const firebaseConfig = {
  apiKey: "AIzaSyB1pNQpY4p7fHaVHCdyC7M6XeWwPWZ205E",
  authDomain: "digital-e-gram-panchayat-ba3cf.firebaseapp.com",
  projectId: "digital-e-gram-panchayat-ba3cf",
  storageBucket: "digital-e-gram-panchayat-ba3cf.firebasestorage.app",
  messagingSenderId: "831218873344",
  appId: "1:831218873344:web:1681f0aaf59399747694e5"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Global services
const auth = firebase.auth();
const db = firebase.firestore();
