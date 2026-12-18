import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const app = initializeApp({
  apiKey: "AIzaSyDEbsFaHvgV-YH19Lmbq5Hg_pHvU1UZ2g0",
  authDomain: "impala-casavera.firebaseapp.com",
  projectId: "impala-casavera",
  appId: "1:796890042563:web:4f78ee289e4f92c70b5276",
});

export const auth = getAuth(app);