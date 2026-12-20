 # Mahiruuu Android

This Capacitor project packages the existing player files into an Android app. The web UI and decoder are bundled locally, so the app shell works offline. Music files remain on the device and must be selected by the user.

## Requirements

- Node.js 20 or newer
- Android Studio with the Android SDK installed
- An Android device or emulator for testing

## Create and build a debug APK

From this directory, run:

```powershell
npm install
npm run android:add
npm run android:apk
```

For later web changes, run `npm run android:apk` again. The copy script refreshes `www` from the web files in the parent directory before syncing Capacitor.

The debug APK is written to:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Copy that file to the phone and open it to install. Android may ask permission to install apps from the file manager or browser used to open it.

Debug APKs are for testing. For a release APK, open the generated `android` project in Android Studio and use **Build > Generate Signed Bundle / APK**. Keep the signing keystore private and backed up; it is required to publish updates under the same app identity.

## Notes

- The project bundles `index.html`, `style.css`, `manifest.json`, `icons/`, and `vendor/`; it does not bundle user music.
- Lyrics are read locally from embedded ID3, FLAC, or MP4 metadata, or from `.lrc` sidecars selected with songs or included in the selected folder; sidecars must share their song's name.
- Fonts are loaded from Google Fonts when online; the existing system-font fallbacks work offline.
- The Android app ID is `com.mahiruuu.musicplayer`. Keep it unchanged after distributing APKs.
