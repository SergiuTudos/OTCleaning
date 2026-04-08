import { initializeApp } from 'firebase/app'
import { getAnalytics, isSupported } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: 'AIzaSyAJ_e1WLfiA_JTuhkNlnNqoZ_PEzUqM_Oo',
  authDomain: 'otcleaning-8ddfb.firebaseapp.com',
  projectId: 'otcleaning-8ddfb',
  storageBucket: 'otcleaning-8ddfb.firebasestorage.app',
  messagingSenderId: '503613651239',
  appId: '1:503613651239:web:e093f7196a22c0bd6e9102',
  measurementId: 'G-8BG693F8W3',
}

const app = initializeApp(firebaseConfig)

let analytics = null
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app)
    }
  })
}

export { app, analytics }
