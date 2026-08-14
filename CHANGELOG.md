# Changelog

All notable changes to Scanly are documented here.

## [1.0.3] - 2026-08-14

- Fixed the scan guide animation so the scanning line travels across the frame correctly.

## [1.0.2] - 2026-07-31

- Improved camera startup and scanning behavior on iPhone Safari and installed Home Screen PWAs.
- Home Screen / older iPhone builds open native camera capture from **Start camera** when live camera is blocked.
- Hardened Apple Home Screen icon tags (`apple-touch-icon`, precomposed, cache-busting) so iPhone picks up the Scanly icon.
- Added native camera capture fallback for older iOS versions.
- Improved QR decoding for captured iPhone photos with lighter multi-pass downscaling and inverted-color detection.
- Fixed same-code rescan after photo decode and corrected live ZXing callback handling.
- Service worker now precaches decoder scripts when available and skips opaque responses.
- Fixed Traditional Chinese and English language switching on older iOS Safari versions.
- Fixed the PWA Home Screen icon and separated camera capture from photo-library selection.

## [1.0.1] - 2026-07-30

Initial release.
