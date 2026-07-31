# Scanly

A fast, private QR code and barcode scanner that runs in the browser.

This project was created with GitHub Copilot, using GPT as the AI assistant.

## Features

- Scan QR codes and common 1D/2D barcode formats with the device camera.
- Scan codes from an uploaded image.
- Open detected HTTP(S) links or copy any decoded content.
- English and Traditional Chinese language support.
- Installable Progressive Web App (PWA).
- Offline app-shell caching through a service worker.
- Camera data is processed locally and is not uploaded by the app.

## Usage

1. Open Scanly on your device/browser.
2. Allow camera access when prompted.
3. Hold a QR code or barcode inside the scan frame.
4. Use **Open link** for URLs or **Copy content** for any decoded value.

You can also choose **Choose a photo** to scan an existing image.

## Local development

No build step or package installation is required. Serve the project directory with any static web server, then open the site in a modern browser.

## Browser support

Scanly uses the native `BarcodeDetector` API when available and falls back to the ZXing browser library loaded from jsDelivr. A browser must support camera access through `getUserMedia` to use live scanning.

## Privacy

Scanly does not upload camera frames or selected images. Camera and image decoding happen in the browser. Network requests are limited to the app assets, the manifest/service worker, and the ZXing fallback library when it is needed.

## Project files

- `index.html` — application UI, translations, camera flow, and barcode decoding.
- `manifest.webmanifest` — PWA metadata and current application version.
- `sw.js` — service-worker caching and version synchronization.
- `icon.svg` — application icon.

## License

This project is licensed under the [MIT License](LICENSE).
