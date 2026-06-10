// firebaseConfig.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDrqBKKrkvwGHBzEpT3_19G4PwB8aRF4Ho",
  authDomain: "kasirapp-fb851.firebaseapp.com",
  projectId: "kasirapp-fb851",
  storageBucket: "kasirapp-fb851.firebasestorage.app",
  messagingSenderId: "774203215012",
  appId: "1:774203215012:web:068bdac4991843313a2a31",
  measurementId: "G-7ZV2GL6SQ2"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);


//const analytics = getAnalytics(app); ini dan measurementId: "G-5LGRW0S55E" sebenarnya tidak terpakai di ReactNative
//ini buat web tracking. boleh dihapus.
