/**
 * Cross-surface event: toggle-reveal a collapsed pane.
 *
 * Dispatched by the keybinds (Cmd-B / Cmd-G, and the titlebar toggles on narrow
 * viewports) with the pane id in `detail`. The layout tree's narrow overlays
 * (tree/renderer.tsx) listen for it and slide the pane over the grid.
 */
export const PANE_TOGGLE_REVEAL_EVENT = 'openamer:pane-toggle-reveal' as const
