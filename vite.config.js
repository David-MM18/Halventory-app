// vite.config.js

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ====================================================================
// 🛑 1. CONFIGURACIÓN FICTICIA (MOCK) DE FIREBASE
// Usamos claves genéricas para que la inicialización NO falle.
// NUNCA uses estas claves en un entorno de producción o público.
// ====================================================================
const FIREBASE_CONFIG = {
  apiKey: "local-dev-key", 
  authDomain: "localhost-dev.firebaseapp.com",
  projectId: "local-app-id", // <-- Lo usaremos como ID principal
  storageBucket: "local-app-id.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:localdev"
};

// ====================================================================
// 🛑 2. VARIABLES ADICIONALES LOCALES
// ====================================================================

// Usamos un ID simple para la ruta de Firestore
const APP_ID = 'local-app-gestion'; 

// Lo dejamos en null: el componente usará signInAnonymously o crypto.randomUUID()
const INITIAL_AUTH_TOKEN = null; 


export default defineConfig({
  plugins: [react()],
  
  // ====================================================================
  // 🛑 3. INYECCIÓN DE VARIABLES GLOBALES
  // ====================================================================
  define: {
    // Inyecta la configuración ficticia
    '__firebase_config': JSON.stringify(FIREBASE_CONFIG), 
    
    // Inyecta el ID de la aplicación
    '__app_id': JSON.stringify(APP_ID),
    
    // Inyecta el token inicial nulo
    '__initial_auth_token': JSON.stringify(INITIAL_AUTH_TOKEN),
  }
});