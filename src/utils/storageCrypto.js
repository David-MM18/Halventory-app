import CryptoJS from 'crypto-js';

// Este SALT es un secreto fijo que debe estar OFUSCADO en tu código.
const PERSISTENCE_SALT = "sallCodLicCrtg_2025"; 

const PUBLIC_KEY_ENCRYPTED = "U2FsdGVkX19+TuEjw8qYJc7Kk1B7mF9tA5V6nB1X3Yg="; 

// 2. Clave secreta (simple, pero oculta) para descifrar la clave pública anterior
const DECRYPTION_SECRET = "CLAVE_SECRETA_PUBLICA";

export function getDecryptedPublicKey() {
    try {
        const bytes  = CryptoJS.AES.decrypt(PUBLIC_KEY_ENCRYPTED, DECRYPTION_SECRET);
        // Convierte los bytes descifrados a texto (la clave pública)
        const decryptedKey = bytes.toString(CryptoJS.enc.Utf8); 
        
        if (!decryptedKey) {
            console.error("Error al descifrar la clave pública. Resultado vacío.");
            return null;
        }
        return decryptedKey;

    } catch (error) {
        console.error("Fallo catastrófico al descifrar la clave pública:", error);
        return null;
    }
}

/**
 * 2. Cifra el token JWT antes de guardarlo en disco.
 */
export function encryptJWT(jwtToken, hardwareID) {
    // Usamos el ID de Hardware como clave de cifrado local
    return CryptoJS.AES.encrypt(jwtToken, hardwareID).toString();
}

/**
 * 3. Descifra el contenido del disco para obtener el token JWT.
 */
export function decryptJWT(encryptedData, hardwareID) {
    try {
        const bytes = CryptoJS.AES.decrypt(encryptedData, hardwareID);
        // El resultado debe ser el JWT en texto plano
        return bytes.toString(CryptoJS.enc.Utf8);
    } catch (error) {
        console.error("Error de descifrado local:", error);
        return null;
    }
}

/**
 * Deriva una clave de cifrado (K) robusta del ID de hardware del cliente.
 * Esto asegura que solo esta máquina pueda descifrar el contenido.
 */
function deriveKeyFromHardwareID(hardwareID) {
    // Usamos PBKDF2 (Password-Based Key Derivation Function) para seguridad
    // La clave final es un hash de 256 bits (32 bytes)
    return CryptoJS.PBKDF2(hardwareID, PERSISTENCE_SALT, {
        keySize: 256 / 32, // 8 words = 256 bits
        iterations: 1000 // Suficientes iteraciones para resistencia
    });
}