# Scanly

A fast, private QR code and barcode scanner that runs in the browser.

This project was created with GitHub Copilot, using GPT/Grok as the AI assistant.

## Features

- Scan QR codes and common 1D/2D barcode formats with the device camera.
- Animated scan guide shows where to position a code in the camera view.
- Scan codes from an uploaded image.
- Open detected HTTP(S) links or copy any decoded content.
- English and Traditional Chinese language support.
- Installable Progressive Web App (PWA).
- Offline app-shell caching through a service worker, including decoder scripts after the first online visit.
- Camera data is processed locally and is not uploaded by the app.
- iPhone Safari and Home Screen support, with live scanning first when available and native camera capture fallback when required.

## Usage

1. Open Scanly on your device/browser.
2. Allow camera access when prompted.
3. Hold a QR code or barcode inside the scan frame.
4. Use **Open link** for URLs or **Copy content** for any decoded value.

You can also choose **Choose a photo** to scan an existing image.

## Local development

No build step or package installation is required. Serve the project directory with any static web server, then open the site in a modern browser.

## Browser support

Scanly uses the native `BarcodeDetector` API when available, then the jsQR decoder for QR codes, and finally the ZXing browser library loaded from jsDelivr. Browsers with `getUserMedia` support can use live scanning. On iPhone Safari, live scanning is tried where the API exists. Installed Home Screen apps and devices that block live camera open the native camera capture sheet from **Start camera**. iOS Home Screen icons come from `apple-touch-icon.png` (180×180), not only the web app manifest.

## Privacy

Scanly does not upload camera frames or selected images. Camera and image decoding happen in the browser. Network requests are limited to the app assets, the manifest/service worker, and the jsQR/ZXing decoder scripts on first load so the service worker can cache them for offline use.

## Project files

- `index.html` — application UI, translations, camera flow, and barcode decoding.
- `manifest.webmanifest` — PWA metadata and current application version.
- `sw.js` — service-worker caching and version synchronization.
- `icon.svg` — application icon.

## License

This project is licensed under the [MIT License](LICENSE).
