// En preload.js
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('licenseApi', {
    // 🛑 Asegúrate que esta función está aquí
    checkLocalLicense: () => ipcRenderer.invoke('license:check-local'), 

    // Las otras que usas en ActivationScreen
    activateLicense: (key) => ipcRenderer.invoke('license:activate', key),
    getHardwareID: () => ipcRenderer.invoke('license:get-hwid'),
    
    // ... cualquier otra función que uses, como checkLicense o loadAndValidateLocalLicense
    // Nota: El error solo menciona 'checkLocalLicense', así que céntrate en esa.
});