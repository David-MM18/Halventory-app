const { app, BrowserWindow, ipcMain } = require('electron'); // 🚨 CORRECCIÓN 1: Añadir ipcMain
const path = require('path');

app.commandLine.appendSwitch('force-gpu-rasterization');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-zero-copy');

// 1. URL de carga (Modo Desarrollo)
const isDev = process.env.NODE_ENV === 'development';
const startUrl = isDev ? 'http://localhost:3000/' : `file://${path.join(__dirname, 'build', 'index.html')}`;

// ======================================================================
// 🚨 CORRECCIÓN 2: REGISTRO DE MANEJADORES IPC MAIN 
// Esto resuelve el error 'No handler registered'
// ======================================================================

// 1. Manejador para la verificación de licencia local (Faltante)
ipcMain.handle('license:check-local', async (event) => {
    // 🛑 IMPORTANTE: Reemplaza esto con tu lógica real de Node.js
    console.log("Electron: Manejador 'license:check-local' ejecutado.");
    return {
        status: 'VALID', // Devolver un valor de prueba para que React avance
        error: null
    };
});

// 2. Manejador para la activación de licencia
ipcMain.handle('license:activate', async (event, key) => {
    // 🛑 IMPORTANTE: Reemplaza esto con tu lógica real de activación
    console.log("Electron: Manejador 'license:activate' ejecutado.");
    return {
        status: 'VALID' // Valor de prueba
    };
});

// 3. Manejador para obtener el Hardware ID
ipcMain.handle('license:get-hwid', async (event) => {
    // 🛑 IMPORTANTE: Reemplaza esto con tu lógica real para obtener el HWID
    console.log("Electron: Manejador 'license:get-hwid' ejecutado.");
    // Ejemplo de un módulo real: const hwid = await require('node-machine-id').machineId();
    return 'HWID_DEMO_123'; // Valor de prueba
});

// ======================================================================

function createWindow() {
    // Crear la ventana del navegador.
    const mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 800,
        minHeight: 600,
        icon: path.join(__dirname, 'public', 'logo.ico'), // Opcional
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js'),
            devTools: isDev,
        },
    });

    // 2. Cargar la URL (React)
    mainWindow.loadURL(startUrl);

    // 🚨 SOLUCIÓN DEVTOOLS: Forzar la apertura en desarrollo
    if (isDev) {
        mainWindow.webContents.openDevTools();
    }

    // 3. Manejo de cierre (macOS)
    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

// 4. Ciclo de vida de la aplicación
app.on('ready', createWindow);

app.on('window-all-closed', () => {
    // Comportamiento diferente para macOS (Cmd + Q)
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    // Recrea la ventana si la app se activa y no hay ventanas abiertas (macOS)
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});