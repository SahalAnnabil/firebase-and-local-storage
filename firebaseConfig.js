import { initializeApp } from 'firebase/app'
import { initializeAuth, getReactNativePersistence } from 'firebase/auth'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyD8izX6ESW3ejlKUo4_Ft9x9U1P0CqAsnE',
  authDomain: 'mahasiswaapp-25.firebaseapp.com',
  projectId: 'mahasiswaapp-25',
  storageBucket: 'mahasiswaapp-25.firebasestorage.app',
  messagingSenderId: '1041832319960',
  appId: '1:1041832319960:web:00b55033257df25926b0ad',
}

const app = initializeApp(firebaseConfig)

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
})

export const db = getFirestore(app)
