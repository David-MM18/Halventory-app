// src/utils/storageHandlers.js

// Ahora solo llama a la API de Electron
export async function loadAndValidateLocalLicense() {
    if (window.licenseApi) {
        // Llama a la función que ahora vive en Node.js
        return await window.licenseApi.checkLocalLicense(); 
    }
    // Fallback si no está en Electron
    return { isValid: false }; 
}

// La función saveEncryptedLicense en React solo necesita llamar a Electron
export async function saveEncryptedLicense(jwtToken) {
    if (window.licenseApi) {
        return await window.licenseApi.activateLicense(jwtToken);
    }
    throw new Error("API de Licencia no disponible.");
}

// IMPORTANTE: Deja solo las funciones que manejan el flujo de React
// y borra cualquier código que use Node.js