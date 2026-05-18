import { getLocalHardwareID } from './hardwareIDGenerator'; 
import jwt from 'jsonwebtoken';
import { getDecryptedPublicKey } from './storageCrypto'; // De la Fase 3, Paso 2
import { LICENSE_STATUS } from './constants';
// ... otras importaciones ...

export async function validateLicenseKey(licenseKey) {
    // ⚠️ Importante: El ID de Hardware es ASÍNCRONO
    const currentHardwareID = await getLocalHardwareID(); 
    
    // ... (El resto de la lógica de verificación síncrona/try-catch) ...

    try {
        const payload = jwt.verify(
            licenseKey,
            getDecryptedPublicKey(), // Usa la clave descifrada
            { algorithms: ['RS256'] }
        );

        // 2. Verificación del Vínculo de Hardware
        if (payload.sub !== currentHardwareID) {
            return { status: LICENSE_STATUS.HARDWARE_MISMATCH };
        }
        
        return { 
            status: LICENSE_STATUS.VALID, 
            expiration: new Date(payload.exp * 1000) 
        };

    } catch (error) {
        // ... (Manejo de errores: EXPIRED, INVALID_SIGNATURE, etc.) ...
        // ...
    }
}