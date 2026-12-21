# ClipVault

[Open the live demo](https://anassbtr.github.io/ClipVault/)

A searchable text clipboard shelf with pinned snippets, one-click copying and optional local persistence.

![ClipVault preview](preview.png)

## Start

Open `index.html` directly, or run the included local server. With Node.js 22 or newer, run `npm start` in this directory and open http://127.0.0.1:8080. The app has no npm runtime dependencies.

## How it works

Paste into the editor or click Read clipboard to request the current text. Review it before saving. The shelf accepts 50 distinct clips of up to 16,000 characters each. Saving a duplicate moves it to the front of its group. Pinned items sort first.

By default clips disappear on reload. Remember on this device opts into unencrypted browser local storage. Turn it off to remove the stored copy. Avoid confidential text and shared devices. There is no background clipboard watcher. Clipboard permissions can require localhost or HTTPS.

## Browser tests

Run `npm install` and then `npm test`. The suite starts an isolated local server and uses Playwright Core with Microsoft Edge. Set the `BROWSER_PATH` environment variable to your Chromium executable to use another installation. Set `CAPTURE=1` to regenerate the preview.
