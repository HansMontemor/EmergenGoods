import { initializeApp, getApps } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getMessaging, getToken } from "firebase/messaging";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: "AIzaSyDppKTBkiMhTWnhr7fl18itRT1Cbv7m4to",
  authDomain: "emergengoods.firebaseapp.com",
  projectId: "emergengoods",
  storageBucket: "emergengoods.appspot.com",
  messagingSenderId: "466981396051",
  appId: "1:466981396051:web:49afa045721621cac630a6",
  measurementId: "G-HMNK5VK37C",
};

let app;
let auth;
let db;
let messaging;

// Initialize Firebase only if it hasn't been initialized yet
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
  
  // Conditionally initialize Auth with persistence for mobile
  auth = Platform.OS === 'web' 
    ? getAuth(app) 
    : initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
  
  db = getFirestore(app);
  
  // Initialize messaging for web (Note: FCM on React Native requires additional setup)
  if (Platform.OS === 'web') {
    messaging = getMessaging(app);
  }
} else {
  // Use already initialized app instance
  app = getApps()[0];
  auth = getAuth(app);
  db = getFirestore(app);
  
  if (Platform.OS === 'web') {
    messaging = getMessaging(app);
  }
}

// Function to get FCM token
const requestFCMPermissionAndToken = async () => {
  try {
    const status = await Notification.requestPermission();
    if (status === 'granted') {
      const currentToken = await getToken(messaging, {
        vapidKey: 'YOUR_PUBLIC_VAPID_KEY', // Add your public VAPID key here
      });
      if (currentToken) {
        console.log('FCM Token:', currentToken);
        return currentToken;
      } else {
        console.warn('No registration token available. Request permission to generate one.');
      }
    } else {
      console.warn('Permission for notifications was not granted.');
    }
  } catch (error) {
    console.error('Error getting FCM token:', error);
  }
};

// Export auth, db, and FCM setup function (if applicable)
export { auth, db, requestFCMPermissionAndToken };
