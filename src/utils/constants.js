// src/utils/constants.js

/**
 * Define los códigos de estado posibles para el proceso de validación de licencias.
 * Esto estandariza la respuesta y facilita la lectura del código.
 */
export const LICENSE_STATUS = {
    // La licencia es válida, la firma coincide y no ha expirado.
    VALID: 'VALID',
    
    // La licencia ha expirado según la fecha en el JWT.
    EXPIRED: 'EXPIRED',
    
    // La firma del JWT no coincide (la clave fue alterada o firmada incorrectamente).
    INVALID_SIGNATURE: 'INVALID_SIGNATURE',
    
    // El ID de hardware de la máquina no coincide con el ID registrado en la licencia.
    HARDWARE_MISMATCH: 'HARDWARE_MISMATCH',
    
    // La licencia no se encuentra, el archivo está corrupto o hay un error de lectura/escritura.
    ERROR: 'ERROR',
    
    // La clave es sintácticamente correcta pero no ha sido activada o validada contra el servidor.
    PENDING_ACTIVATION: 'PENDING_ACTIVATION',
};