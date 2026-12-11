# OpenBadge

Virtual mascot badge app. Built with Vite + TypeScript, packaged for Android with Capacitor, and served as an installable PWA for iOS and everything else.

## Install

### Android (APK)

Download the latest `OpenBadge-x.y.apk` from [Releases](https://github.com/MekhyW/OpenBadge/releases) and open it on your phone. Android asks you to allow installs from your browser or file manager the first time.

### iOS / iPadOS (home screen app)

1. Open https://mekhyw.github.io/OpenBadge/ in Safari.
2. Tap Share, then Add to Home Screen.
3. Launch OpenBadge from the home screen.

Don't worry! The app works offline after the first launch. Your profile and uploaded videos are stored on the device only, in the home screen app's own storage, separate from Safari.

## Development

```bash
npm install
npm start            # dev server at http://localhost:5173
npm run build        # production web build in dist/ (includes the service worker)
npm run update       # build + sync into the Android project
npx cap open android
```

## Releases

Both are built by GitHub Actions:

- PWA: [`.github/workflows/pages.yml`](.github/workflows/pages.yml) deploys `dist/` to GitHub Pages on every push to `main`. One-time setup: Settings → Pages → Source: GitHub Actions.
- APK: [`.github/workflows/android.yml`](.github/workflows/android.yml) builds a release APK on every push to `main` (downloadable from the run's artifacts). Pushing a `v*` tag also publishes a GitHub Release with the APK attached:

  ```bash
  npm run version:android   # bump versionCode / versionName
  git commit -am "Release v1.9" && git tag v1.9 && git push --follow-tags
  ```

### APK signing

Android only installs an update over an existing app if both are signed with the same key. Add these repository secrets (Settings → Secrets and variables → Actions) so every CI build uses your release key:

| Secret | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | base64 of the keystore (see below) |
| `ANDROID_KEYSTORE_PASSWORD` | keystore password |
| `ANDROID_KEY_ALIAS` | key alias |
| `ANDROID_KEY_PASSWORD` | key password |

To get the base64 value onto your clipboard:

On Windows:
```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path android/release.jks))) | Set-Clipboard
```

On macOS/Linux: `base64 -w0 android/release.jks` (macOS: `base64 -i android/release.jks`).

Create a key once with `keytool -genkeypair -v -keystore android/release.jks -alias openbadge -keyalg RSA -keysize 2048 -validity 10000` and keep it somewhere safe. If you lose it, users must uninstall before they can install new versions.

For local release builds, create `android/keystore.properties` (gitignored):

```properties
storeFile=release.jks
storePassword=...
keyAlias=openbadge
keyPassword=...
```

Without a key, release builds are signed with the debug key. They install fine, but CI debug keys change between runs, so updates need an uninstall first.
