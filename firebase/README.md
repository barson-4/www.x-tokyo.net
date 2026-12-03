# JÄGERBOMB ranking setup (Firebase / Firestore)

The game uses Cloud Firestore and anonymous Firebase Authentication. Every qualifying registration creates a separate document, so the same name can appear more than once and one browser can submit under different names. PUSH MODE keeps using the existing `jagerbomb_rankings` collection; SWING MODE uses a separate `jagerbomb_swing_rankings` collection. Each public query returns at most 50 entries. Existing personal-best documents remain visible in the list.

## Set up without billing

1. Create a Firebase project and keep it on the **Spark** plan. Do not link a Cloud Billing account or upgrade to Blaze.
2. Register a Web App in Firebase Project settings and copy `apiKey`, `authDomain`, `projectId`, and `appId` into [`../games/firebase-config.js`](../games/firebase-config.js).
3. In **Authentication → Sign-in method**, enable **Anonymous**.
4. Create the default **Cloud Firestore** database in production mode.
5. Publish [`firestore.rules`](firestore.rules) in Firebase Console → Firestore Database → Rules. Alternatively, from a configured Firebase CLI project, run `firebase deploy --only firestore:rules`.
6. Commit and push the configured file to GitHub Pages.

The Spark plan currently includes 1 GiB of Firestore storage, 50,000 document reads/day, 20,000 writes/day, and 10 GiB/month outbound data transfer. If a Spark quota is exceeded, Firebase shuts off use of that product for the rest of the month; it does not automatically bill over quota. Do not upgrade the project if the requirement is to keep the bill at zero.

Firestore rules allow public queries with a limit of 50 in both ranking collections, and allow anonymous users to create entries whose IDs are tied to their guest account. Entries cannot be updated or deleted by clients. After publishing changes to `firestore.rules`, both mode leaderboards can be read and written. The browser config is public by design; never put a service-account private key in the site.

Each full leaderboard query can read up to 50 documents. Avoid reloading the list multiple times after a single score submission; the game reuses the server-fetched list after a successful write. As a rough upper bound, 50,000 daily reads cover 1,000 full 50-entry queries, before other reads and security-rule-dependent costs.

Guest identity is saved in browser storage. Clearing site data or switching devices creates a new guest identity. Scores are still calculated in client-side game code, so the rules cannot prove that a submitted score was earned honestly.
