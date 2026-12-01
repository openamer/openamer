//! OpenAmer Setup — Tauri entrypoint.
//!
//! Spawns a single window pointed at the React frontend (apps/bootstrap-installer/src/).
//! All install-time work lives in `bootstrap.rs` and is invoked through the Tauri
//! commands registered at the bottom of `run()`.
//!
//! The Windows-subsystem strip lives on the binary crate (src/main.rs), not
//! here — a crate-level attribute on a lib doesn't propagate to the linker
//! flags of the executable that consumes it.

mod bootstrap;
mod events;
mod install_script;
mod paths;
mod powershell;
mod update;

use std::sync::Arc;
use tokio::sync::Mutex;

/// How the installer was invoked. Resolved once from the process args in
/// `run()` and exposed to the frontend via `get_mode` so it can route to the
/// install flow (first-run onboarding) or the update flow (driven by the
/// desktop app handing off via `OpenAmer-Setup.exe --update`).
///
/// Bare launch (double-click, first-run) => Install.
/// `--update` (spawned by the desktop's "Update" button) => Update.
#[derive(Debug, Clone, Copy, PartialEq, Eq, serde::Serialize)]
#[serde(rename_all = "lowercase")]
pub enum AppMode {
    Install,
    Update,
}

impl AppMode {
    /// Resolve the mode from an argument iterator. Anything containing the
    /// `--update` flag selects Update; otherwise Install. Kept arg-iterator
    /// generic (not reading `std::env` directly) so it's unit-testable.
    pub fn from_args<I, S>(args: I) -> Self
    where
        I: IntoIterator<Item = S>,
        S: AsRef<str>,
    {
        for a in args {
            if a.as_ref() == "--update" {
                return AppMode::Update;
            }
        }
        AppMode::Install
    }
}

/// Returns true when the args request a forced installer UI (repair/reinstall)
/// via `--reinstall` or `--repair`, which overrides the macOS launcher
/// fast-path so a broken install can be repaired. Arg-iterator generic so it's
/// unit-testable, mirroring `AppMode::from_args`. Independent of mode selection:
/// these flags never flip Install<->Update.
pub fn force_setup_from_args<I, S>(args: I) -> bool
where
    I: IntoIterator<Item = S>,
    S: AsRef<str>,
{
    args.into_iter()
        .any(|a| a.as_ref() == "--reinstall" || a.as_ref() == "--repair")
}

/// Process-wide install state, shared across Tauri commands.
///
/// The bootstrap is a one-shot, single-tenant process — we only need one
/// of these per window. `Arc<Mutex<...>>` lets command handlers grab it
/// without lifetime gymnastics.
pub struct AppState {
    pub bootstrap: Mutex<Option<bootstrap::BootstrapHandle>>,
    /// How this process was launched (install vs update). Immutable for the
    /// lifetime of the process; read by the `get_mode` command.
    pub mode: AppMode,
}

impl AppState {
    fn new(mode: AppMode) -> Self {
        Self {
            bootstrap: Mutex::new(None),
            mode,
        }
    }
}

/// Frontend → Rust: which flow should the UI render?
#[tauri::command]
fn get_mode(state: tauri::State<'_, Arc<AppState>>) -> AppMode {
    state.mode
}

/// The language the installed desktop app is currently set to.
///
/// The setup window used to answer this from `localStorage` and the OS locale
/// only, so an app running in German updated itself in Bosnian: measured
/// 2026-11-18, the window read `AŽURIRANJE APLIKACIJE OPENAMER` while the app
/// behind it was German. `display.language` in the installed `config.yaml` is
/// the app's own answer, so it wins over any guess.
///
/// Returns `None` when nothing is installed yet (fresh install), when the file
/// is unreadable, or when no `display.language` is set — the frontend then keeps
/// its existing order (remembered pick, OS locale, English).
#[tauri::command]
fn app_language() -> Option<String> {
    let config = std::path::PathBuf::from(paths::get_openamer_home()).join("config.yaml");
    let text = std::fs::read_to_string(config).ok()?;

    // Deliberately a scanner, not a YAML parse: this crate has no YAML
    // dependency, and the value needed is one scalar in one known top-level block.
    let mut in_display = false;

    for line in text.lines() {
        let indented = line.starts_with(' ') || line.starts_with('\t');

        if !indented {
            // A top-level key ends the block we were watching.
            in_display = line.trim_end().starts_with("display:");

            // `display: {language: de}` — inline mapping, handled in place.
            if let Some(rest) = line.trim().strip_prefix("display:") {
                if let Some(value) = language_value(rest.trim()) {
                    return Some(value);
                }
            }

            continue;
        }

        if in_display {
            if let Some(value) = language_value(line.trim()) {
                return Some(value);
            }
        }
    }

    None
}

/// `language: de` / `{language: de}` / `"de"` → `Some("de")`.
fn language_value(text: &str) -> Option<String> {
    let stripped = text.trim_start_matches('{').trim();
    let rest = stripped.strip_prefix("language:")?.trim();
    let value = rest
        .trim_matches(|c: char| c == ',' || c == '}' || c == '"' || c == '\'')
        .trim();

    if value.is_empty() || value == "''" {
        return None;
    }

    Some(value.to_string())
}


#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    // Tracing → bootstrap-installer.log under OPENAMER_HOME/logs/ so install
    // failures leave a trail for support. Console output also goes here in
    // debug builds.
    let _guard = paths::init_logging();

    let mode = AppMode::from_args(std::env::args().skip(1));
    // Escape hatch: `--reinstall`/`--repair` forces the installer UI even when
    // OpenAmer is already installed, so users can re-run setup to repair a broken
    // install instead of the launcher fast path silently relaunching the app.
    let force_setup = force_setup_from_args(std::env::args().skip(1));
    tracing::info!(?mode, force_setup, "OpenAmer installer starting");

    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_process::init())
        .plugin(tauri_plugin_shell::init())
        .manage(Arc::new(AppState::new(mode)))
        .setup(move |app| {
            use tauri::Manager;
            // Launcher fast path (macOS only): a bare ("Install") launch when
            // OpenAmer is already installed should NOT show the installer or
            // rebuild — it should just open the app, so the /Applications
            // "OpenAmer" doubles as a normal launcher (first run installs, every
            // later run launches instantly). The window is kept hidden until
            // here via `"visible": false` so this path never flashes a window.
            //
            // Gated to macOS deliberately: on Windows/Linux the installer keeps
            // its existing behavior (Windows users relaunch via the Start
            // Menu/Desktop "OpenAmer" shortcuts that install.ps1 creates, and a
            // reliable detached relaunch there needs the DETACHED_PROCESS +
            // startup-grace handling used by launch_openamer_desktop — out of
            // scope here). So this is a pure no-op on non-macOS.
            //
            // `--reinstall`/`--repair` opts out so a broken install can be
            // repaired by re-running setup instead of launching the bad app.
            if cfg!(target_os = "macos") && mode == AppMode::Install && !force_setup {
                let install_root = paths::openamer_home().join("openamer-agent");
                if bootstrap::openamer_is_installed(&install_root) {
                    match bootstrap::spawn_installed_desktop(&install_root) {
                        Ok(()) => {
                            // Brief grace so the spawned app is registered
                            // before we exit (mirrors launch_openamer_desktop).
                            std::thread::sleep(std::time::Duration::from_millis(200));
                            tracing::info!(
                                "openamer already installed — relaunched desktop; exiting installer"
                            );
                            app.handle().exit(0);
                            return Ok(());
                        }
                        Err(err) => {
                            tracing::warn!(
                                ?err,
                                "relaunch of installed desktop failed; showing installer UI"
                            );
                        }
                    }
                }
            }
            // First run / repair install, or Update mode: reveal the UI.
            match app.get_webview_window("main") {
                Some(win) => {
                    // Config width/height are applied as PHYSICAL pixels on
                    // Windows, so on a 125% display a 1180px window would only
                    // offer a ~944px CSS viewport — the two-column layout then
                    // clips. Pin the design size in LOGICAL pixels instead, so
                    // the CSS viewport is 1180x820 on every display.
                    if let Err(err) = win.set_size(tauri::LogicalSize::new(1180.0, 820.0)) {
                        tracing::warn!(?err, "could not apply logical window size");
                    }
                    if let Err(err) = win.set_min_size(Some(tauri::LogicalSize::new(900.0, 620.0)))
                    {
                        tracing::warn!(?err, "could not apply logical minimum size");
                    }
                    if let Err(err) = win.center() {
                        tracing::warn!(?err, "could not centre the installer window");
                    }
                    if let Err(err) = win.show() {
                        tracing::error!(?err, "failed to show main installer window");
                    }
                }
                None => {
                    tracing::error!(
                        "main installer window not found; installer UI will not appear"
                    );
                }
            }

            // Update mode is a hand-off from the desktop: the desktop already
            // exited and re-launched us as `--update`. Do NOT depend on the
            // WebView frontend to kick off `start_update` — if the embedded
            // frontend fails to load (missing/stale dist assets, WebView2 GPU
            // init lag, etc.) the async `start_update` never fires and the
            // updater hangs forever, stranding the desktop in its update-wait
            // loop. Start the update from Rust directly on setup. Re-entrancy
            // is safe: `update::start_update` is guarded by the `UPDATE_RUNNING`
            // compare-exchange, so a late frontend `startUpdate()` call simply
            // re-emits the manifest instead of racing a second update.
            //
            // Windows desktop is openamer-bootstrap-lib's primary target; this
            // hardening deliberately applies on every platform so the update
            // hand-off is never hostage to a GUI-loading race.
            if mode == AppMode::Update {
                tracing::info!(
                    "update mode: auto-starting update from Rust (no WebView dependency)"
                );
                let handle = app.handle().clone();
                tauri::async_runtime::spawn(async move {
                    match update::start_update(handle).await {
                        Ok(()) => tracing::info!("Rust auto-start update triggered"),
                        Err(err) => {
                            tracing::error!(?err, "Rust auto-start update failed");
                        }
                    }
                });
            }

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            // Mode (install vs update)
            get_mode,
            // The language the installed app is set to — the update window
            // speaks the app's language, not the OS locale's.
            app_language,
            // Bootstrap lifecycle
            bootstrap::start_bootstrap,
            bootstrap::cancel_bootstrap,
            bootstrap::get_bootstrap_status,
            // Update lifecycle
            update::start_update,
            // Hand-off
            bootstrap::launch_openamer_desktop,
            // Diagnostics
            paths::get_log_path,
            paths::get_openamer_home,
            paths::open_log_dir,
            paths::open_log_file,
        ])
        .run(tauri::generate_context!())
        .expect("error while running OpenAmer Setup");
}

#[cfg(test)]
mod tests {
    use super::{force_setup_from_args, AppMode};

    #[test]
    fn bare_args_are_install() {
        assert_eq!(AppMode::from_args(Vec::<String>::new()), AppMode::Install);
        assert_eq!(AppMode::from_args(["--foo", "bar"]), AppMode::Install);
    }

    #[test]
    fn update_flag_selects_update() {
        assert_eq!(AppMode::from_args(["--update"]), AppMode::Update);
        assert_eq!(
            AppMode::from_args(["--something", "--update", "--else"]),
            AppMode::Update
        );
    }

    #[test]
    fn reinstall_and_repair_flags_force_setup() {
        assert!(force_setup_from_args(["--reinstall"]));
        assert!(force_setup_from_args(["--repair"]));
        assert!(force_setup_from_args(["--foo", "--repair", "--bar"]));
    }

    #[test]
    fn bare_or_unrelated_args_do_not_force_setup() {
        assert!(!force_setup_from_args(Vec::<String>::new()));
        assert!(!force_setup_from_args(["--foo", "bar"]));
        // --update must not be mistaken for a force-setup flag.
        assert!(!force_setup_from_args(["--update"]));
    }

    #[test]
    fn force_setup_flags_do_not_affect_mode_selection() {
        // The repair flags must never flip Install<->Update.
        assert_eq!(AppMode::from_args(["--reinstall"]), AppMode::Install);
        assert_eq!(AppMode::from_args(["--repair"]), AppMode::Install);
        assert_eq!(
            AppMode::from_args(["--update", "--reinstall"]),
            AppMode::Update
        );
    }
}
