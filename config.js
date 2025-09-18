// Your Firebase project configuration
const firebaseConfig = {
    apiKey: "AIzaSyAUGuu0TguI_TF6KvgBkKx49HTk5yOCMw4",
    authDomain: "registroservicio-80517.firebaseapp.com",
    projectId: "registroservicio-80517",
    storageBucket: "registroservicio-80517.firebasestorage.app",
    messagingSenderId: "680461904632",
    appId: "1:680461904632:web:ff95f9bbf8044da16d290d"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = firebase.auth();
const db = firebase.firestore();

console.log("Firebase initialized successfully!");   