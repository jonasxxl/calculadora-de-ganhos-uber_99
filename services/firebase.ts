import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Replace with your real Firebase config from the Firebase Console
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Configuração do Google Provider com prompt de seleção de conta e escopos do Drive
export const googleProvider = new GoogleAuthProvider();

// IMPORTANTE: Força a janela de seleção de conta a aparecer sempre
googleProvider.setCustomParameters({
    prompt: 'select_account' // Sempre mostra a janela de seleção de e-mail
});

// Solicita permissões básicas de perfil e e-mail
googleProvider.addScope('profile');
googleProvider.addScope('email');

// Solicita permissão para backup no Google Drive (AppFolder)
// Isso permite que o app salve dados de backup no Drive do usuário
googleProvider.addScope('https://www.googleapis.com/auth/drive.appdata');
