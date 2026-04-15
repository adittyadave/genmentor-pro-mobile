import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// GenMentor Pro Firebase Configuration
// Registered for iOS, Android, and Web
const firebaseConfig = {
  apiKey: "AIzaSyDZU4xbBrEYYrvnKyx-ggDVTWehVhBJ9e8",
  authDomain: "genmentor-pro-v1-adii.firebaseapp.com",
  projectId: "genmentor-pro-v1-adii",
  storageBucket: "genmentor-pro-v1-adii.firebasestorage.app",
  messagingSenderId: "308918855653",
  appId: "1:308918855653:web:ef34dac12848b7eeec710c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
