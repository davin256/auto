// Temporary Firebase configuration with graceful fallback
// This handles the case where Firebase might not be installed yet

let firebaseApp: any = null;
let auth: any = null;
let firestore: any = null;
let storage: any = null;

// Firebase configuration - get these values from Firebase Console
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || 'AIzaSyCLQxuaVHhC35AS8J8dtDCu7Md_urXu-LI',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'auto-swift-001.firebaseapp.com',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'auto-swift-001',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || 'auto-swift-001.firebasestorage.app',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '921445823115',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '1:921445823115:web:1b605df9c96607807d1a8e',
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || 'G-B1FRJ0EHT4',
};

// Validate configuration
const validateConfig = () => {
  const requiredKeys = [
    'EXPO_PUBLIC_FIREBASE_PROJECT_ID',
    'EXPO_PUBLIC_FIREBASE_API_KEY',
    'EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN',
    'EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET',
    'EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
    'EXPO_PUBLIC_FIREBASE_APP_ID'
  ];

  const missingKeys = requiredKeys.filter(key => !process.env[key]);
  
  if (missingKeys.length > 0) {
    console.error('🔥 Firebase Config Error: Missing environment variables:', missingKeys);
    console.error('🔥 Please add these to your .env file');
    return false;
  }

  return true;
};

// Check if Firebase SDK is available
const isFirebaseSDKAvailable = async (): Promise<boolean> => {
  try {
    // Try to import Firebase dynamically
    await import('firebase/app');
    return true;
  } catch (error) {
    console.warn('🔥 Firebase SDK not available. Run: npx expo install firebase');
    return false;
  }
};

// Initialize Firebase
export const initializeFirebase = async (): Promise<{ 
  app: any | null; 
  auth: any | null; 
  firestore: any | null; 
  storage: any | null;
  success: boolean;
  error?: string;
}> => {
  try {
    console.log('🔥 Firebase: Starting initialization...');

    // Check if Firebase SDK is available
    const sdkAvailable = await isFirebaseSDKAvailable();
    if (!sdkAvailable) {
      return {
        app: null,
        auth: null,
        firestore: null,
        storage: null,
        success: false,
        error: 'Firebase SDK not installed. Please run: npx expo install firebase'
      };
    }

    // Validate configuration first
    if (!validateFirebaseConfig()) {
      return {
        app: null,
        auth: null,
        firestore: null,
        storage: null,
        success: false,
        error: 'Firebase configuration is incomplete'
      };
    }

    // Dynamically import Firebase modules
    const { initializeApp, getApps } = await import('firebase/app');
    const { getAuth } = await import('firebase/auth');
    const { getFirestore } = await import('firebase/firestore');
    const { getStorage } = await import('firebase/storage');

    // Check if Firebase is already initialized
    if (getApps().length === 0) {
      console.log('🔥 Firebase: Initializing new app...');
      firebaseApp = initializeApp(firebaseConfig);
    } else {
      console.log('🔥 Firebase: Using existing app...');
      firebaseApp = getApps()[0];
    }

    // Initialize Firebase services
    auth = getAuth(firebaseApp);
    firestore = getFirestore(firebaseApp);
    storage = getStorage(firebaseApp);

    console.log('🔥 Firebase: Successfully initialized ✅');
    console.log('🔥 Firebase: Project ID:', firebaseConfig.projectId);

    return {
      app: firebaseApp,
      auth,
      firestore,
      storage,
      success: true
    };
  } catch (error) {
    console.error('🔥 Firebase: Initialization failed ❌', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown Firebase initialization error';
    
    // Provide helpful error messages
    if (errorMessage.includes('Unable to resolve module')) {
      return {
        app: null,
        auth: null,
        firestore: null,
        storage: null,
        success: false,
        error: 'Firebase SDK not installed. Please run: npx expo install firebase'
      };
    }

    return {
      app: null,
      auth: null,
      firestore: null,
      storage: null,
      success: false,
      error: errorMessage
    };
  }
};

// Export initialized services (lazy initialization)
let firebaseServices: Awaited<ReturnType<typeof initializeFirebase>> | null = null;

export const getFirebaseServices = async () => {
  if (!firebaseServices) {
    firebaseServices = await initializeFirebase();
  }
  return firebaseServices;
};

// Export individual services with null checks
export const getFirebaseApp = async (): Promise<any | null> => {
  const services = await getFirebaseServices();
  return services.app;
};

export const getFirebaseAuth = async (): Promise<any | null> => {
  const services = await getFirebaseServices();
  return services.auth;
};

export const getFirebaseFirestore = async (): Promise<any | null> => {
  const services = await getFirebaseServices();
  return services.firestore;
};

export const getFirebaseStorage = async (): Promise<any | null> => {
  const services = await getFirebaseServices();
  return services.storage;
};

// Check if Firebase is properly configured
export const isFirebaseConfigured = async (): Promise<boolean> => {
  const services = await getFirebaseServices();
  return services.success && services.app !== null;
};

// Get Firebase project configuration for debugging
export const getFirebaseConfig = () => {
  return {
    projectId: firebaseConfig.projectId,
    hasRequiredKeys: validateFirebaseConfig(),
    sdkAvailable: false // Will be updated when checked
  };
};

// Return a concrete web-style config object (useful for debugging)
export const getFirebaseWebConfig = () => ({
  apiKey: firebaseConfig.apiKey,
  authDomain: firebaseConfig.authDomain,
  projectId: firebaseConfig.projectId,
  storageBucket: firebaseConfig.storageBucket,
  messagingSenderId: firebaseConfig.messagingSenderId,
  appId: firebaseConfig.appId,
  measurementId: firebaseConfig.measurementId,
});

// New validator that accepts env or hardcoded fallbacks
const validateFirebaseConfig = () => {
  const fields: Array<[string, any]> = [
    ['apiKey', firebaseConfig.apiKey],
    ['authDomain', firebaseConfig.authDomain],
    ['projectId', firebaseConfig.projectId],
    ['storageBucket', firebaseConfig.storageBucket],
    ['messagingSenderId', firebaseConfig.messagingSenderId],
    ['appId', firebaseConfig.appId],
  ];
  const missing = fields.filter(([_, v]) => !v);
  if (missing.length > 0) {
    console.error('dY"� Firebase Config Error: Missing values:', missing.map(([k]) => k));
    return false;
  }
  return true;
};
