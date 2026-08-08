// =============================================
// 🔥 CONFIGURATION FIREBASE - NK PHONE
// =============================================

const firebaseConfig = {
    apiKey: "AIzaSyASC-YfEPwVYDPCmqD-o33rK6kaZebhc6M",
    authDomain: "nk-phone-c9773.firebaseapp.com",
    projectId: "nk-phone-c9773",
    storageBucket: "nk-phone-c9773.appspot.com",
    messagingSenderId: "340621069828",
    appId: "1:340621069828:web:a008761d2fa9af5fdc6f51"
};

// Initialiser Firebase
firebase.initializeApp(firebaseConfig);

// Services
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

console.log('🔥 Firebase initialisé');