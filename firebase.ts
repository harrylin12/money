import * as firebaseApp from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  deleteDoc, 
  updateDoc, 
  doc, 
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import type { Expense } from './types';

// TODO: Replace with your actual Firebase project configuration
const firebaseConfig = {
  // Cast import.meta to any to avoid TypeScript errors when env types are not loaded
  apiKey: (import.meta as any).env?.VITE_FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: (import.meta as any).env?.VITE_FIREBASE_AUTH_DOMAIN || "YOUR_AUTH_DOMAIN",
  projectId: (import.meta as any).env?.VITE_FIREBASE_PROJECT_ID || "YOUR_PROJECT_ID",
  storageBucket: (import.meta as any).env?.VITE_FIREBASE_STORAGE_BUCKET || "YOUR_STORAGE_BUCKET",
  messagingSenderId: (import.meta as any).env?.VITE_FIREBASE_MESSAGING_SENDER_ID || "YOUR_SENDER_ID",
  appId: (import.meta as any).env?.VITE_FIREBASE_APP_ID || "YOUR_APP_ID"
};

// Singleton pattern for Firebase App
const app = !firebaseApp.getApps().length ? firebaseApp.initializeApp(firebaseConfig) : firebaseApp.getApp();
export const db = getFirestore(app);

// Collection Reference
const EXPENSES_COLLECTION = 'expenses';

// Service Functions
export const expenseService = {
  // Real-time subscription
  subscribeToExpenses: (callback: (expenses: Expense[]) => void) => {
    const q = query(
      collection(db, EXPENSES_COLLECTION), 
      orderBy('date', 'desc'),
      orderBy('createdAt', 'desc')
    );
    
    return onSnapshot(q, (snapshot) => {
      const expenses = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Expense[];
      callback(expenses);
    }, (error) => {
      console.error("Error fetching expenses:", error);
      // Fallback for demo purposes if no firebase config
      callback([]); 
    });
  },

  addExpense: async (expense: Omit<Expense, 'id'>) => {
    try {
      await addDoc(collection(db, EXPENSES_COLLECTION), {
        ...expense,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      console.error("Error adding expense:", error);
      throw error;
    }
  },

  updateExpense: async (id: string, updates: Partial<Expense>) => {
    try {
      const docRef = doc(db, EXPENSES_COLLECTION, id);
      await updateDoc(docRef, updates);
    } catch (error) {
      console.error("Error updating expense:", error);
      throw error;
    }
  },

  deleteExpense: async (id: string) => {
    try {
      await deleteDoc(doc(db, EXPENSES_COLLECTION, id));
    } catch (error) {
      console.error("Error deleting expense:", error);
      throw error;
    }
  }
};