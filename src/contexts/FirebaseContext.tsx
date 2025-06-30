import React, { createContext, useContext } from 'react'
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Firebase configuration - Replace with your actual config
const firebaseConfig = {
	apiKey: 'AIzaSyC3AGn2qsxPiI_MkCAzCU3CUHqm8KpCwL4',
	authDomain: 'portfolio-4808b.firebaseapp.com',
	projectId: 'portfolio-4808b',
	storageBucket: 'portfolio-4808b.firebasestorage.app',
	messagingSenderId: '338596407255',
	appId: '1:338596407255:web:2da6c510e4f20f2731cd92',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

interface FirebaseContextType {
  db: typeof db
  app: typeof app
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined)

export const useFirebase = () => {
  const context = useContext(FirebaseContext)
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider')
  }
  return context
}

interface FirebaseProviderProps {
  children: React.ReactNode
}

export const FirebaseProvider: React.FC<FirebaseProviderProps> = ({ children }) => {
  return (
    <FirebaseContext.Provider value={{ db,app }}>
      {children}
    </FirebaseContext.Provider>
  )
}