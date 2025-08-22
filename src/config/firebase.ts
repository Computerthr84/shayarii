import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence, indexedDBLocalPersistence } from 'firebase/auth';
import { getFirestore, enableNetwork, disableNetwork } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Replace with your Firebase config
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

const app = initializeApp(firebaseConfig);

// Initialize Auth with platform-specific persistence
export const auth = Platform.OS === 'web' 
  ? initializeAuth(app, {
      persistence: indexedDBLocalPersistence
    })
  : initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage)
    });

export const firestore = getFirestore(app);

// Enable offline persistence
export const enableOffline = () => disableNetwork(firestore);
export const enableOnline = () => enableNetwork(firestore);

export default app;