import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore";

// Your actual configuration from Google 
const firebaseConfig = {
  apiKey: "AIzaSyDUqbF2xRDu1PIMh4nqHr4nDTuJIUtWU0I",
  authDomain: "she-decides.firebaseapp.com",
  projectId: "she-decides",
  storageBucket: "she-decides.firebasestorage.app",
  messagingSenderId: "601179881765",
  appId: "1:601179881765:web:17f852074e612b4bbd9acc",
  measurementId: "G-K7KRCC50NC"
};

// Initialize the "Bridge"
const app = initializeApp(firebaseConfig);

// Connect to the Database (Firestore)
export const db = getFirestore(app);

// A helper function so your pages can fetch data easily
export const fetchFromDB = async (collectionName) => {
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching from Firebase:", error);
    return [];
  }
};
