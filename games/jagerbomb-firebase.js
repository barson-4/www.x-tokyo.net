import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  getAuth,
  onAuthStateChanged,
  signInAnonymously
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {
  collection,
  doc,
  getDocsFromServer,
  getFirestore,
  limit,
  orderBy,
  query,
  runTransaction
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

const config = window.JAGERBOMB_FIREBASE_CONFIG;
if (!config?.apiKey || !config?.authDomain || !config?.projectId || !config?.appId) {
  throw new Error('Firebase web app configuration is missing.');
}

const app = initializeApp(config);
const auth = getAuth(app);
const db = getFirestore(app);

function currentUser() {
  return new Promise((resolve, reject) => {
    let unsubscribe = () => {};
    unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    }, reject);
  });
}

async function getGuestUser() {
  const existingUser = await currentUser();
  if (existingUser) {
    if (!existingUser.isAnonymous) {
      throw new Error('A guest account is required to submit a score.');
    }
    return existingUser;
  }

  const credential = await signInAnonymously(auth);
  return credential.user;
}

function rankingCollection(mode) {
  return mode === 'swing' ? 'jagerbomb_swing_rankings' : 'jagerbomb_rankings';
}

export async function loadTopFifty(mode = 'auto') {
  const rankingQuery = query(
    collection(db, rankingCollection(mode)),
    orderBy('score', 'desc'),
    limit(50)
  );
  const snapshot = await getDocsFromServer(rankingQuery);
  return snapshot.docs.map((entry) => ({
    playerName: entry.data().playerName,
    score: entry.data().score
  }));
}

export async function submitBest(playerName, score, mode = 'auto') {
  const user = await getGuestUser();
  const rankingRef = doc(db, rankingCollection(mode), user.uid);

  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(rankingRef);
    const previousBest = snapshot.exists() ? snapshot.data().score : 0;
    if (score <= previousBest) return previousBest;

    transaction.set(rankingRef, { playerName, score });
    return score;
  });
}
