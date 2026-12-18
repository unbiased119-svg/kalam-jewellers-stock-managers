# KALAM JEWELLERS — Stock Manager

A minimal, responsive stock lookup and inventory application for KALAM JEWELLERS. Built on the existing KARTFLOW React/Vite project foundation, with a small local Node.js JSON server so desktop and phones on the same Wi-Fi use the same stock file.

## Included
- Search by exact unique code or partial code/name/category.
- Product fields: Unique Code, Item Name, Weight (grams), Item Picture, Category.
- Add, edit and delete products; duplicate codes are rejected.
- Excel (.xlsx/.xls) and CSV import; matching unique codes update existing records.
- Excel template download.
- Picture import: fill the `Item Picture` column with an image filename such as `KJ001.jpg`, then select the corresponding picture files in the image picker workflow (see below). Images can also be uploaded individually when adding/editing a product.
- JSON backup and restore.
- Responsive mobile and desktop layout.
- Shared local data file at `data/kalam-stock.json`; no cloud account or external database.

## Windows setup
1. Install Node.js LTS (Node 20 or newer) from https://nodejs.org/.
2. Extract this ZIP to a folder such as `C:\KALAM-Stock-Manager`.
3. Double-click `Run-KALAM-Stock-Manager.bat`. On first run it installs dependencies (internet is required for this one-time install).
4. The app opens at `http://localhost:5173`.
5. Keep the server and app command windows open while using it.

Alternatively, open PowerShell in the extracted folder and run `npm install`, then `npm run dev`. Open `http://localhost:5173`.

## Use from your phone on the same Wi-Fi
1. Connect the phone and Windows computer to the same Wi-Fi network.
2. Find the computer's local IPv4 address: open Command Prompt and run `ipconfig`; use the IPv4 Address under the connected Wi-Fi/Ethernet adapter (for example `192.168.1.25`).
3. On the phone, open `http://192.168.1.25:5173` (replace the example with your computer's actual IP).
4. If Windows Firewall asks, allow Node.js on **Private networks only**. Do not expose the app to public networks or forward router ports.
5. The phone and desktop now access the same local JSON stock file through the computer. The computer and both server processes must remain on and running.

## Excel import format
Download `KALAM-JEWELLERS-Stock-Template.xlsx` from the app. Use these columns:
- `Unique Code` — required and must be unique.
- `Item Name` — required.
- `Weight` — required numeric value in grams.
- `Category` — e.g. Gold, Silver, Diamond.
- `Item Picture` — optional image filename (e.g. `KJ001.jpg`).

Import reads the first worksheet. Existing unique codes are updated; new codes are added. Importing rows without a matching image filename keeps the existing picture (if any). For pictures, use the individual product picture upload in Add/Edit for guaranteed import. Excel cell text containing a data:image/... URL is also accepted. Standard Excel-embedded pictures are not extracted by this import workflow; use image files with the matching filename or upload pictures in the product editor.

## Data and backup
The authoritative stock data is saved in `data/kalam-stock.json` beside the app. Back up regularly using **Backup stock**. Do not delete this file. The JSON backup can be restored using **Restore backup**.

## Important local-only behavior
- No cloud synchronization. Phone access is only available while on the same Wi-Fi/LAN as the running computer.
- Each phone uses the local web page to call the computer's server; it does not store a separate stock copy.
- Keep this app on a trusted private network. The simple local server is intended for a single trusted shop user and is not designed for public internet exposure or multi-user access.

## Multiple product pictures (updated)

You can attach many pictures in one batch:
1. Give each image a filename that starts with the product's Unique Code.
2. For example, for product `KJ001`, use `KJ001.jpg`, `KJ001-2.jpg`, `KJ001-3.jpg`. For `KJ002`, use `KJ002.jpg` and `KJ002-2.jpg`.
3. In the app, click **Choose multiple pictures** and select all the image files at once (use Ctrl+A in the file picker to select all files in the folder).
4. Click **Attach to products**. The app matches the filename to the product code and adds those images to that product.
5. Click any product card to open its larger details window. All attached pictures appear in a horizontal gallery, along with its code, name, weight and category.

For Excel import, select the image files first, then click **Import Excel**. In the spreadsheet, the `Item Picture` column can contain the exact image filename. Files named with the product code (as above) are also matched automatically.

## Android app (Capacitor)
This source is prepared for an installable Android app. See `README-ANDROID.md` for the full Android Studio build steps. On Windows, run `Build-Android.bat` after installing Android Studio and Node.js. The phone app uses the same PC-hosted stock API; enter the PC IPv4 address with `:3001` in the app's gear/settings screen. An Android SDK and internet access for the first dependency download are required to produce the APK.
