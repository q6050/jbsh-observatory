import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 사진에 있는 정확한 키값으로 업데이트했습니다!
const firebaseConfig = {
  apiKey: "AIzaSyBpSd1BgYk0ptSvTni8QXtqVjlH_wRkdQ0",
  authDomain: "jbsh-observatory.firebaseapp.com",
  projectId: "jbsh-observatory",
  storageBucket: "jbsh-observatory.firebasestorage.app",
  messagingSenderId: "431809006696",
  appId: "1:431809006696:web:dec11ecf624788a64fffdd",
  measurementId: "G-G64048PCK1"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };