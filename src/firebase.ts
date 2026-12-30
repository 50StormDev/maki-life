import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, inMemoryPersistence, initializeAuth } from 'firebase/auth'
import { firebaseConfig } from './config'

const config = firebaseConfig(import.meta.env)
const auth = config ? initializeAuth(initializeApp(config), { persistence: inMemoryPersistence }) : null

if (auth && import.meta.env.VITE_USE_FIREBASE_EMULATOR === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
}

export { auth }
