# Farina & Fiamma — Italian Restaurant Management System

## What is included
- `index.html`, `style.css`, `app.js`: GitHub Pages app, no build process.
- `data.json`: original restaurant description, 20 menu dishes, recipes, 62 initial stock ingredients.
- `images/`: dish images and restaurant logo.
- `firebase-config.js`: replace placeholders with your own Firebase Web SDK configuration.
- `firestore.rules`: restricted database rules; replace the staff UID before publishing.
- `logic.mjs`: shared recipe quantity calculations and stock validation.

The preview displays the seed menu while Firebase is not configured, but does not permit management operations. For exam evidence, you MUST connect your real Firebase project. Nothing is stored in localStorage as a substitute for Firestore.

## 1. Firebase project (free Spark plan is sufficient for normal practice)
1. Open https://console.firebase.google.com/ and create a project named with your own GitHub username, for example `yourusername-farina-fiamma`.
2. In Project Overview select Add app, Web (`</>`), register an app. You do not need Firebase Hosting.
3. From the web app's SDK configuration, copy the `firebaseConfig` object (not a service account key). In GitHub, open `firebase-config.js`, click Edit, replace the placeholder object but keep `export const firebaseConfig =`, then commit. Alternatively edit the file before uploading. Analytics is not required.
4. Build/Databases & Storage → Firestore Database → Create database → Standard edition (default database) → choose location → production mode.
5. Authentication → Get started → Sign-in method → Email/Password: enable and save. Authentication → Users → Add user. Create an email/password you will remember, then copy the UID displayed for that user. Do NOT commit passwords to GitHub. If necessary, add your GitHub Pages hostname (YOUR-USERNAME.github.io) in Authentication → Settings → Authorized domains.
6. Firestore Database → Rules. Copy the contents of `firestore.rules`, replace `REPLACE_WITH_YOUR_STAFF_UID` with that UID, and Publish. For a second authorized reviewer, list both UIDs inside the array, separated by a comma. Never make your Firestore database publicly writable. The public menu is readable, but management is restricted to designated users.

## 2. GitHub upload and publishing
1. Extract the ZIP. Upload the contents of this folder, including the `images` folder, to the root of YOUR existing public repository (do not upload a ZIP as the website).
2. Commit from your GitHub account. Make real additional commits as you configure, test and improve the project. In Settings → Pages → Source choose Deploy from a branch → main → /(root) → Save.
3. Open the published URL shown by GitHub Pages. Usually `https://YOUR-USERNAME.github.io/farina-fiamma-final/`. A local `file://` double-click is not suitable for the module and fetch; use GitHub Pages.
4. On the live page, click Staff login, sign in using the Firebase Authentication user, then Stock → **Load data**. This creates missing menu and stock documents only; existing quantities are never overwritten. The first import should add 82 documents (20 dishes + 62 ingredients). Repeated imports should add 0.
5. Check Firestore Data tab. All menu and stock operations must now reflect Firestore directly. The `orders` and `stockMovements` collections appear after the first relevant writes.

## 3. Exam proof / test checklist
- Menu: 20 documents, open `margherita` in `menuItems`. Take a full-screen screenshot with project name and real date/time.
- Stock before: open `stock/mozzarella`; expected initial quantity 5000 g and minimum 1000 g. Capture screenshot.
- New order: choose Pizza Margherita, quantity 2, Add item, Send order to kitchen. Confirm stock has not changed yet.
- Kitchen: Start preparing. Mozzarella should change from 5000 to 4700 g. Other ingredients also decrease; `stockMovements` records each deduction. Take the after screenshot of the same stock document. **Ready** records completion time without another deduction.
- Reload the site and verify orders persist. Click Load data again: mozzarella must remain 4700 g, no duplicate documents.
- Create an order of more than the available portions; Start preparing must show an insufficient stock warning and leave order New and all stock unchanged. Cancel by leaving it New (do not use it in report counts).
- To test visible low stock, prepare enough orders to fall below an ingredient minimum, or use the Firestore Console to temporarily set a low practice quantity. Add a delivery in Stock; verify positive movement and increased quantity. Reports count Ready orders, include portions of Preparing/Ready orders, and list low-stock ingredients.
- Capture screenshots with Windows taskbar showing real date/time, project name containing your username, and actual document fields. Do not crop, edit or fabricate evidence.

## 4. Turnitin
Use the separately supplied written-content document, not this README, source code or ZIP. If you change any descriptions/recipes, update both published menu documents and the Word file so they match. The similarity result is not known until Turnitin checks it.

## Data assumptions
All stock and recipes use grams or milliliters. Prepared rice, pizza dough, tomato sauce, beef ragù, vegetable stock and gnocchi are stocked components. The menu's preparation times are active/service times using mise en place; desserts require advance chilling. Prices and initial stock are fictional practice values, not commercial costing. AI-generated dish photo assets are included; no remote picture URLs are stored in Firestore.

## Troubleshooting
- `permission-denied`: check the UID in published Rules and Authentication sign-in.
- Menu empty: sign in and click Load data in Stock. Don't manually add 20 documents.
- Browser shows preview: edit firebase-config.js with your actual project configuration and redeploy.
- Blank site: ensure index.html, data.json, app.js, firebase-config.js, logic.mjs and style.css are all at the repository root; confirm images folder is present and the Pages deployment finished.
- If a Firebase project is not yet set up, the app cannot create authentic Firestore proof or screenshots.
