// electron/license-handler.js
// Este código se ejecuta en el proceso de Node.js, libre de las restricciones de Webpack.

// 🚨 1. IMPORTACIONES DE MÓDULOS DE NODE.JS (Requiere 'npm install jsonwebtoken fs-extra path macaddress crypto-js')

const fs = require('fs').promises; // Para operaciones asíncronas de archivos
const path = require('path');       // Para construir rutas de archivos
const jwt = require('jsonwebtoken');  // Para verificar la firma de la licencia (JWT)
const CryptoJS = require('crypto-js'); // Para cifrado/descifrado local de la licencia
// const macaddress = require('macaddress'); // Ejemplo para obtener HW ID

// 2. CONSTANTES GLOBALES
const LICENSE_STATUS = {
    VALID: 'VALID',
    EXPIRED: 'EXPIRED',
    INVALID_SIGNATURE: 'INVALID_SIGNATURE',
    HARDWARE_MISMATCH: 'HARDWARE_MISMATCH',
    ERROR: 'ERROR',
    PENDING_ACTIVATION: 'PENDING_ACTIVATION',
};

// Ruta donde se guardará el archivo de licencia cifrado del usuario
const LICENSE_FILE = path.join(process.env.APPDATA || (process.platform == 'darwin' ? process.env.HOME + 'Library/Preferences' : process.env.HOME + "/.local/share"), 'HalVentory', 'license.dat');
const PUBLIC_KEY_CIPHER = 'TU_CLAVE_MAESTRA_PARA_CIFRAR_LA_PUBLICA'; // ¡Cambia esta clave!
const LICENSE_STORAGE_KEY = 'TU_CLAVE_SECRETA_PARA_STORAGE'; // ¡Cambia esta clave!

// --- 3. FUNCIONES DE UTILIDAD DE CRYPTO Y HW ID ---

/**
 * Función para obtener el Hardware ID del equipo.
 * Debe ser la misma lógica usada para generar la licencia.
 */
async function getLocalHardwareID() {
    try {
        // **IMPORTANTE:** Implementa aquí la lógica para obtener un ID único.
        // Ejemplo simple (debes usar librerías como 'macaddress' o 'systeminformation' para algo robusto):
        // const mac = await macaddress.one();
        const hwId = 'SIMULATED-HW-ID-12345'; 
        
        console.log("HANDLER: Hardware ID generado:", hwId);
        return hwId;
    } catch (error) {
        console.error("HANDLER: Error al obtener Hardware ID.", error);
        return 'ERROR_HW_ID';
    }
}

/**
 * Descifra el JWT cifrado antes de pasarlo a jwt.verify.
 * Se asume que el JWT se guardó cifrado con una clave de almacenamiento (LICENSE_STORAGE_KEY).
 */
function decryptJWT(encryptedJWT) {
    const bytes = CryptoJS.AES.decrypt(encryptedJWT, LICENSE_STORAGE_KEY);
    const decryptedText = bytes.toString(CryptoJS.enc.Utf8);
    return decryptedText;
}

/**
 * Cifra el JWT para guardarlo de forma segura en el disco local.
 */
function encryptJWT(plainJWT) {
    const encryptedText = CryptoJS.AES.encrypt(plainJWT, LICENSE_STORAGE_KEY).toString();
    return encryptedText;
}

/**
 * Descifra la clave pública codificada/cifrada (si la tienes).
 * Nota: Lo ideal es que la clave pública esté integrada de forma segura.
 */
async function getDecryptedPublicKey() {
    // Si tu clave pública está en base64 en el código o un archivo seguro:
    const publicKeyBase64 = 'TU_CLAVE_PUBLICA_BASE64_O_CODIFICADA_AQUI'; // ¡Cambia esto!
    // const decryptedKey = Buffer.from(publicKeyBase64, 'base64').toString('utf8');
    
    // Para el ejemplo, usamos una cadena simple:
    const decryptedKey = 'TU_CLAVE_PUBLICA_REAL_AQUI'; 
    
    return decryptedKey;
}

// --- 4. LÓGICA DE VALIDACIÓN CENTRAL ---

/**
 * Valida la firma del JWT, verifica la expiración y el Hardware ID.
 * @param {string} rawJWT La clave JWT sin cifrar (o la que se va a validar).
 * @returns {object} { status: LICENSE_STATUS, payload: object, error: string }
 */
async function validateLicenseKey(rawJWT) {
    console.log("HANDLER: Iniciando validación de la JWT.");
    const publicKey = await getDecryptedPublicKey();
    
    try {
        // 1. Verificar la firma y contenido del JWT
        const payload = jwt.verify(rawJWT, publicKey, { algorithms: ['RS256'] });
        
        // 2. Verificación de Hardware ID
        const currentHardwareId = await getLocalHardwareID();
        if (payload.hardwareId !== currentHardwareId) {
            console.error("HANDLER: Error de Hardware ID: Mismatch.");
            return { status: LICENSE_STATUS.HARDWARE_MISMATCH, details: 'Hardware ID mismatch' };
        }
        
        console.log("HANDLER: Licencia verificada y válida. Payload:", payload);
        return { status: LICENSE_STATUS.VALID, payload };

    } catch (error) {
        let status = LICENSE_STATUS.ERROR;
        
        if (error.name === 'TokenExpiredError') {
            status = LICENSE_STATUS.EXPIRED;
        } else if (error.name === 'JsonWebTokenError') {
            status = LICENSE_STATUS.INVALID_SIGNATURE;
        }
        
        console.error(`HANDLER: Fallo de validación [${status}]:`, error.message);
        return { status, error: error.message };
    }
}

// --- 5. LÓGICA DE MANEJO DE ARCHIVOS ---

/**
 * Carga el archivo de licencia cifrado del disco, lo descifra y lo valida.
 */
async function loadAndValidateLocalLicense() {
    try {
        const encryptedJWT = await fs.readFile(LICENSE_FILE, 'utf8');
        
        // 1. Descifrar el contenido
        const rawJWT = decryptJWT(encryptedJWT);
        
        // 2. Validar la licencia descifrada
        return await validateLicenseKey(rawJWT);

    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log("HANDLER: No se encontró el archivo de licencia local.");
            return { status: LICENSE_STATUS.PENDING_ACTIVATION };
        }
        console.error("HANDLER: Error al leer/descifrar el archivo local.", error);
        return { status: LICENSE_STATUS.ERROR, error: `Error de lectura: ${error.message}` };
    }
}

/**
 * Recibe la clave de licencia, la valida, la cifra y la guarda.
 * @param {string} rawJWT La clave de licencia tal como la ingresó el usuario.
 */
async function saveEncryptedLicense(rawJWT) {
    // 1. Validar la clave ANTES de guardarla
    const validationResult = await validateLicenseKey(rawJWT);

    if (validationResult.status !== LICENSE_STATUS.VALID) {
        console.log("HANDLER: No se puede guardar, la licencia no es válida.");
        return validationResult; 
    }

    try {
        // 2. Cifrar la clave para guardarla de forma segura
        const encryptedJWT = encryptJWT(rawJWT);
        
        // 3. Asegurarse de que el directorio exista
        await fs.mkdir(path.dirname(LICENSE_FILE), { recursive: true });
        
        // 4. Escribir el archivo
        await fs.writeFile(LICENSE_FILE, encryptedJWT, 'utf8');
        
        console.log("HANDLER: Licencia válida y guardada con éxito.");
        return { status: LICENSE_STATUS.VALID };

    } catch (error) {
        console.error("HANDLER: Error al guardar la licencia.", error);
        return { status: LICENSE_STATUS.ERROR, error: `Error de escritura: ${error.message}` };
    }
}


// --- 6. EXPORTACIÓN DE LA API PARA preload.js ---

module.exports = {
    // Exportamos las funciones que serán llamadas desde React
    getLocalHardwareID, // Renombrada para mayor claridad en el export
    validateLicenseKey,
    saveEncryptedLicense,
    loadAndValidateLocalLicense,
    
    // Exportamos las constantes (útil si React las necesita para mapear estados)
    LICENSE_STATUS
};