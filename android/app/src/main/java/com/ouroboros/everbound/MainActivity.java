package com.ouroboros.everbound;

import android.app.Activity;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.IOException;
import java.net.URLConnection;
import java.util.Collections;

public final class MainActivity extends Activity {
    private static final String GAME_HOST = "game.local";
    private static final String TAG = "Everbound";
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.rgb(27, 18, 12));
        getWindow().setNavigationBarColor(Color.rgb(27, 18, 12));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(27, 18, 12));
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setSupportZoom(false);
        webView.setWebViewClient(new OfflineGameClient());
        setContentView(webView);

        if (savedInstanceState == null) {
            webView.loadUrl("https://" + GAME_HOST + "/index.html");
        } else {
            webView.restoreState(savedInstanceState);
        }
        enterImmersiveMode();
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        webView.saveState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            enterImmersiveMode();
        }
    }

    @Override
    public void onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    private void enterImmersiveMode() {
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }

    private final class OfflineGameClient extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (!"https".equals(uri.getScheme()) || !GAME_HOST.equals(uri.getHost())) {
                return errorResponse(403, "Forbidden");
            }

            String path = uri.getPath();
            if (path == null || path.contains("..")) {
                return errorResponse(400, "Invalid asset path");
            }
            String assetPath = "game" + ("/".equals(path) ? "/index.html" : path);
            try {
                String mimeType = URLConnection.guessContentTypeFromName(assetPath);
                if (assetPath.endsWith(".js")) {
                    mimeType = "text/javascript";
                } else if (mimeType == null) {
                    mimeType = "application/octet-stream";
                }
                return new WebResourceResponse(
                        mimeType,
                        null,
                        "UTF-8",
                        200,
                        "OK",
                        Collections.singletonMap("Cache-Control", "no-store"),
                        getAssets().open(assetPath));
            } catch (IOException exception) {
                Log.e(TAG, "Offline game asset could not be opened: " + assetPath, exception);
                return errorResponse(404, "Game asset not found");
            }
        }

        private WebResourceResponse errorResponse(int statusCode, String reason) {
            return new WebResourceResponse(
                    "text/plain", "UTF-8", statusCode, reason, Collections.emptyMap(), null);
        }
    }
}
