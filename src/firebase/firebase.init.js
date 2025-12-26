// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDUF5DL1idt7s0NkioRi5HZD0R2bU62fZQ",
  authDomain: "devfolio-bc7e2.firebaseapp.com",
  projectId: "devfolio-bc7e2",
  storageBucket: "devfolio-bc7e2.firebasestorage.app",
  messagingSenderId: "311825279392",
  appId: "1:311825279392:web:e8b7fd8a08774821a31cc5",
  measurementId: "G-YPTCHGKMXY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export { auth };
export default app;