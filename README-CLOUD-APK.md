# Build the KALAM JEWELLERS APK online (GitHub Actions)

This project is configured to build an installable **debug APK** on GitHub's cloud runners. You do not need Android Studio or the Android SDK on your own Windows PC. You do need a GitHub account and an internet connection.

## What the online build does

The workflow installs the project dependencies, compiles the React/Vite app, generates the Capacitor Android project, enables HTTP for the app's private shop-Wi-Fi connection, builds `app-debug.apk`, and stores it as a downloadable GitHub Actions artifact.

## Step 1 — Create a GitHub repository

1. Open https://github.com and sign in or create an account.
2. Create a new repository, for example `kalam-jewellers-stock-manager`.
3. Choose **Private** if you do not want the source code to be public.
4. Do not add a README, .gitignore, or licence during repository creation (the project already has its files).

## Step 2 — Upload the project files

1. Extract this ZIP on your Windows PC.
2. Open the extracted project folder. You should see `package.json`, `src`, `server.mjs`, `.github`, and `scripts`.
3. In your new GitHub repository, choose **Add file → Upload files**.
4. Upload the *contents* of the extracted project folder, including the hidden `.github` folder and its `workflows/android-apk.yml` file. Do not upload only the outer folder.
5. Commit the files to the `main` branch.

If Windows or the browser hides `.github`, use GitHub's web editor to create `.github/workflows/android-apk.yml` and paste the workflow contents from this ZIP. Make sure the `scripts/enable-android-cleartext.py` file is also uploaded.

## Step 3 — Start the cloud build

1. Open the repository on GitHub.
2. Select the **Actions** tab and allow Actions if GitHub asks.
3. Select **Build KALAM JEWELLERS Android APK** on the left.
4. Press **Run workflow**, keep branch `main`, and press the green **Run workflow** button.
5. Wait for the run to finish. A green check means the build completed.

A push to `main` or `master` also starts a build automatically.

## Step 4 — Download the APK

1. Open the completed workflow run.
2. Scroll to **Artifacts** at the bottom.
3. Download `KALAM-JEWELLERS-Android-APK`.
4. Extract the downloaded artifact ZIP. It contains `app-debug.apk`.
5. Transfer `app-debug.apk` to your Android phone and open it to install. Android may ask you to allow installation from that file app; only install APKs you built from your own repository.

This is a **debug APK for testing**, not a Play Store release. It is suitable for installing directly on your own shop phone. A Play Store or broadly distributed release should use a properly signed release build and a securely stored signing key.

## Step 5 — Connect to your shop PC

1. Start the KALAM Windows stock server on the shop PC.
2. Connect the Android phone and PC to the same trusted Wi-Fi network.
3. Find the PC's IPv4 address by running `ipconfig` in Windows Command Prompt.
4. In the app's settings, enter `http://PC-IP:3001`, replacing `PC-IP` with the PC's address, for example `http://192.168.1.25:3001`.
5. Tap **Test & connect**.

The PC must stay switched on and the stock server must keep running. Stock data remains in `data/kalam-stock.json` on the PC. Allow Node.js through Windows Firewall on **Private networks only**. Do not expose port 3001 to the public internet or set up router port forwarding.

## Notes and troubleshooting

- The GitHub Actions workflow builds the Android client only; it does not host or move your stock database to GitHub.
- Keep the Windows server and its `data` folder backed up.
- If the workflow fails, open the failed run and inspect the first red step. Common causes include a missing hidden `.github` workflow file or missing `scripts/enable-android-cleartext.py`.
- The workflow is configured to use Java 17 and Node.js 20, and generates the Android project from Capacitor during the cloud build.
- The workflow's APK is a debug build. GitHub retains the downloadable artifact for 14 days.
