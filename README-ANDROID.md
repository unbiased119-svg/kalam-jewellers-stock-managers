# KALAM JEWELLERS — Android app build

## Easiest option: build the APK online

You can build an installable debug APK on GitHub Actions without installing Android Studio. Follow **README-CLOUD-APK.md**. The project includes `.github/workflows/android-apk.yml`, which builds the APK and uploads it as a downloadable artifact.


This project adds an installable Android app shell to the existing KALAM JEWELLERS Stock Manager. It keeps the Windows PC as the single source of truth for stock; the Android app connects to the PC over the shop's private Wi-Fi.

## Important: what you need
- A Windows PC with the KALAM stock server folder.
- Android Studio (current stable) with Android SDK installed.
- Node.js 20+ and internet for the first dependency download.
- Android phone and Windows PC on the same trusted Wi-Fi.

## 1. Start the Windows stock server
Extract the project, open Command Prompt in the project folder, and run:

```bat
npm install
npm run dev
```

Keep this running. The API listens on port `3001` and the web app is on port `5173`. For Android, only the API port is needed after the app is built.

Find the PC's IPv4 address with `ipconfig`, for example `192.168.1.25`. Allow Node.js through Windows Firewall on **Private networks only**. Do not expose port 3001 to the public internet or configure router port forwarding.

## 2. Generate the Android Studio project
Open a terminal in this project folder and run:

```bat
npm install
npx cap add android
npm run android:sync
npx cap open android
```

If `android` already exists, skip `npx cap add android`.

## 3. Allow the local Wi-Fi API (HTTP)
The local PC API uses HTTP on a private LAN. In `android/app/src/main/AndroidManifest.xml`, add `android:usesCleartextTraffic="true"` to the existing `<application ...>` element. Keep Android's INTERNET permission (Capacitor normally adds it). This is needed only for the private local HTTP connection; do not use public Wi-Fi or expose the API to the internet.

## 4. Build and install the APK
In Android Studio:
1. Wait for Gradle sync to finish.
2. Connect the Android phone with USB debugging enabled, or use an emulator.
3. Choose **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
4. Android Studio shows the APK location. Copy the APK to the phone and install it. For sharing a release build, use **Build > Generate Signed Bundle / APK** and keep the signing key private.

## 5. Connect the Android app to the PC
1. Start the Windows stock server (`npm run dev`).
2. Connect the phone to the same Wi-Fi.
3. Open KALAM JEWELLERS on Android and tap the gear icon.
4. Enter the PC address, for example `http://192.168.1.25:3001`.
5. Tap **Test & connect**. The app checks `/api/health` and saves the address on the phone.

If the PC's IP address changes, update it in the gear/settings screen. The PC must remain on and the server must remain running. Stock data stays in `data/kalam-stock.json` on the PC. Continue taking regular backups.

## Features carried forward
- Product search by unique code, name or category.
- Add, edit and delete products.
- Product details and multi-picture gallery.
- Bulk picture matching by product code.
- Excel import and template download (desktop/browser file picker support).
- JSON backup and restore.
- White-and-gold KALAM JEWELLERS interface.

## Build note
This ZIP contains the Capacitor-ready source and setup instructions, not a precompiled APK. An Android SDK/Gradle environment and the Capacitor/Android dependencies are required to compile the APK. The current build environment did not complete npm dependency installation, so an APK could not be compiled or tested here.
