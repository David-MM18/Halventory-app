// ⚠️ IMPORTANTE: Esta es la clave pública que obtuviste de my_public.pem.
// La Clave Pública debe ser una cadena MULTILÍNEA exacta, incluyendo los encabezados.
export const PUBLIC_KEY_PEM = `
-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAs...
... (AQUÍ VA EL RESTO DE TU CLAVE PÚBLICA) ...
-----END PUBLIC KEY-----
`; 

// Nota: En la implementación final, esta cadena debe estar OFUSCADA o CIFRADA con una clave XOR simple.