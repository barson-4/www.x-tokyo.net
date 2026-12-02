# JÄGERBOMB ranking setup (Firebase / Firestore)

The game uses Cloud Firestore and anonymous Firebase Authentication. Each browser gets a guest account and stores one personal best document. The public query returns at most 50 entries.

## Set up without billing

1. Create a Firebase project and keep it on the **Spark** plan. Do not link a Cloud Billing account or upgrade to Blaze.
2. Register a Web App in Firebase Project settings and copy `apiKey`, `authDomain`, `projectId`, and `appId` into [`../games/firebase-config.js`](../games/firebase-config.js).
3. In **Authentication → Sign-in method**, enable **Anonymous**.
4. Create the default **Cloud Firestore** database in production mode.
5. Publish [`firestore.rules`](firestore.rules) in Firebase Console → Firestore Database → Rules. Alternatively, from a configured Firebase CLI project, run `firebase deploy --only firestore:rules`.
6. Commit and push the configured file to GitHub Pages.

The Spark plan currently includes 1 GiB of Firestore storage, 50,000 document reads/day, 20,000 writes/day, and 10 GiB/month outbound data transfer. If a Spark quota is exceeded, Firebase shuts off use of that product for the rest of the month; it does not automatically bill over quota. Do not upgrade the project if the requirement is to keep the bill at zero.

Firestore rules only allow public ranking queries with a limit of 50, and allow each anonymous user to create or improve only their own best score. The browser config is public by design; never put a service-account private key in the site.

Guest identity is saved in browser storage. Clearing site data or switching devices creates a new guest identity. Scores are still calculated in client-side game code, so the rules cannot prove that a submitted score was earned honestly.
