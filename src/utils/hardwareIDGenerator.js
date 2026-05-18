
/**
 * Genera un ID único y persistente de la máquina.
 * * NOTA: Esta función DEBE ser asíncrona porque obtener la MAC lo es.
 */
/**
 * Llama a la función expuesta por Electron en el contexto global ('electronAPI').
 * Esto se ejecuta fuera del alcance de Webpack.
 */
export async function getLocalHardwareID() {
    // window.electronAPI.getLocalHardwareID es accesible si la precarga fue exitosa
    // `window` es global en el Renderer Process
    if (window.electronAPI && window.electronAPI.getLocalHardwareID) {
        return await window.electronAPI.getLocalHardwareID();
    } else {
        console.error("Error: Electron API no está disponible. ¿Preload script cargado?");
        // Fallback si no está en entorno Electron
        return 'FALLBACK_WEB_APP_ID_0000'; 
    }
}