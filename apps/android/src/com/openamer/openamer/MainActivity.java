package com.openamer.openamer;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.text.InputType;
import android.util.TypedValue;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;

/**
 * OpenAmer for Android.
 *
 * The phone-side OpenAmer lives in Termux (see docs/getting-started/termux.md):
 * the CLI, the agent and the web dashboard all run there. This activity is the
 * shell around it:
 *
 *   - Termux bridge: one tap runs the official installer, starts the dashboard,
 *     or runs `openamer doctor` inside Termux (RUN_COMMAND service, requires
 *     Termux with allow-external-apps enabled).
 *   - Dashboard view: a WebView pointed at the OpenAmer web UI. Default is the
 *     phone-local dashboard (http://127.0.0.1:9119, what `openamer dashboard`
 *     serves); any other gateway URL works too.
 */
public class MainActivity extends Activity {

    private static final String TERMUX_PACKAGE = "com.termux";
    private static final String TERMUX_RUN_SERVICE = "com.termux.app.RunCommandService";
    private static final String TERMUX_BASH = "/data/data/com.termux/files/usr/bin/bash";
    private static final String TERMUX_HOME = "/data/data/com.termux/files/home";

    private static final String DEFAULT_URL = "http://127.0.0.1:9119";
    private static final String INSTALL_CMD =
            "curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | bash";
    private static final String START_CMD = "openamer dashboard --no-open";
    private static final String DOCTOR_CMD = "openamer doctor";

    private SharedPreferences prefs;
    private WebView web;
    private EditText urlField;
    private TextView status;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        prefs = getSharedPreferences("openamer", MODE_PRIVATE);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        int pad = dp(10);
        root.setPadding(pad, pad, pad, pad);

        TextView title = new TextView(this);
        title.setText("OpenAmer");
        title.setTextSize(TypedValue.COMPLEX_UNIT_SP, 22);
        root.addView(title);

        urlField = new EditText(this);
        urlField.setSingleLine(true);
        urlField.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI);
        urlField.setHint(DEFAULT_URL);
        urlField.setText(prefs.getString("url", DEFAULT_URL));
        root.addView(urlField);

        Button connect = new Button(this);
        connect.setText("Connect");
        connect.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                connect();
            }
        });
        root.addView(connect);

        root.addView(buttonRow(
                button("Install in Termux", INSTALL_CMD),
                button("Start dashboard", START_CMD)));
        root.addView(buttonRow(
                button("Doctor", DOCTOR_CMD),
                openTermuxButton()));

        status = new TextView(this);
        status.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        status.setText(termuxHint());
        root.addView(status);

        web = new WebView(this);
        LinearLayout.LayoutParams webParams =
                new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f);
        web.setLayoutParams(webParams);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        web.setWebViewClient(new WebViewClient());
        root.addView(web);

        setContentView(root);
        connect();
    }

    private LinearLayout buttonRow(Button left, Button right) {
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.addView(left, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        row.addView(right, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        return row;
    }

    private Button button(String label, final String command) {
        Button b = new Button(this);
        b.setText(label);
        b.setAllCaps(false);
        b.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                runInTermux(command);
            }
        });
        return b;
    }

    private Button openTermuxButton() {
        Button b = new Button(this);
        b.setText("Open Termux");
        b.setAllCaps(false);
        b.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                Intent launch = getPackageManager().getLaunchIntentForPackage(TERMUX_PACKAGE);
                if (launch == null) {
                    status.setText("Termux is not installed on this device.");
                    return;
                }
                startActivity(launch);
            }
        });
        return b;
    }

    private String termuxHint() {
        if (!isTermuxInstalled()) {
            return "Termux is not installed — install Termux (F-Droid or GitHub), then use Install in Termux.";
        }
        return "Termux bridge ready. Termux needs allow-external-apps=true (termux.properties) to accept commands.";
    }

    private boolean isTermuxInstalled() {
        try {
            getPackageManager().getPackageInfo(TERMUX_PACKAGE, 0);
            return true;
        } catch (PackageManager.NameNotFoundException e) {
            return false;
        }
    }

    private void runInTermux(String command) {
        if (!isTermuxInstalled()) {
            status.setText("Termux is not installed on this device.");
            return;
        }
        try {
            Intent intent = new Intent();
            intent.setClassName(TERMUX_PACKAGE, TERMUX_RUN_SERVICE);
            intent.setAction("com.termux.RUN_COMMAND");
            intent.putExtra("com.termux.RUN_COMMAND_PATH", TERMUX_BASH);
            intent.putExtra("com.termux.RUN_COMMAND_ARGUMENTS", new String[]{"-c", command});
            intent.putExtra("com.termux.RUN_COMMAND_WORKDIR", TERMUX_HOME);
            intent.putExtra("com.termux.RUN_COMMAND_BACKGROUND", true);
            intent.putExtra("com.termux.RUN_COMMAND_SESSION_ACTION", "0");
            startService(intent);
            status.setText("Sent to Termux: " + command);
        } catch (Exception e) {
            status.setText("Termux refused the command (" + e.getMessage()
                    + ") — enable allow-external-apps in Termux.");
        }
    }

    private void connect() {
        String url = urlField.getText().toString().trim();
        if (url.isEmpty()) {
            url = DEFAULT_URL;
        }
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
            url = "http://" + url;
        }
        prefs.edit().putString("url", url).apply();
        status.setText("Loading " + url);
        web.loadUrl(url);
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) {
            web.goBack();
            return;
        }
        super.onBackPressed();
    }

    private int dp(int value) {
        return (int) TypedValue.applyDimension(
                TypedValue.COMPLEX_UNIT_DIP, value, getResources().getDisplayMetrics());
    }
}