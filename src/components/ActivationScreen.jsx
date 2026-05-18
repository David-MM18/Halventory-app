import React, { useState } from 'react';
// Importamos useNavigate para la redirección después de la activación
import { useNavigate } from 'react-router-dom'; 

import './ActivationCss.css';

// Redefinición de los estados de licencia para el Renderizador (React)
const LICENSE_STATUS = {
    VALID: 'VALID',
    EXPIRED: 'EXPIRED',
    INVALID_SIGNATURE: 'INVALID_SIGNATURE',
    HARDWARE_MISMATCH: 'HARDWARE_MISMATCH',
    ERROR: 'ERROR',
    PENDING_ACTIVATION: 'PENDING_ACTIVATION',
};

// Se elimina la prop { onLicenseValid } ya que usamos useNavigate
function ActivationScreen() { 
    const navigate = useNavigate(); 

    const [keyInput, setKeyInput] = useState('');
    const [message, setMessage] = useState('Ingrese su Clave de Producto para activar.');
    const [isLoading, setIsLoading] = useState(false);
    const [currentHwId, setCurrentHwId] = useState('Cargando...'); 

    // 1. Obtener y mostrar el ID de Hardware al cargar
    React.useEffect(() => {
        const fetchHwId = async () => {
            let id = "N/A (Desarrollo)";

            // Llamada segura a la API de Electron
            if (window.licenseApi && window.licenseApi.getHardwareID) {
                try {
                    id = await window.licenseApi.getHardwareID();
                } catch (error) {
                    console.error("Error al obtener HW ID:", error);
                    id = "ERROR_HW_ID";
                }
            }
            setCurrentHwId(id);
        };
        fetchHwId();
    }, []);

    const handleActivate = async () => {
        if (!keyInput) return;

        setIsLoading(true);
        setMessage('Verificando clave y activando, espere...');

        // 🚨 SOLUCIÓN: Declaramos validationResult aquí para que sea accesible en finally
        let validationResult = { status: LICENSE_STATUS.ERROR }; 

        if (window.licenseApi && window.licenseApi.activateLicense) {

            try {
                // Asignamos el resultado de la llamada IPC
                validationResult = await window.licenseApi.activateLicense(keyInput); 

                switch (validationResult.status) {
                    case LICENSE_STATUS.VALID:
                        setMessage(`✅ Activación Exitosa! Redirigiendo a Login...`);
                        
                        // Redireccionamos a Login después de un breve delay
                        setTimeout(() => {
                            navigate('/Login'); 
                        }, 1500); 
                        
                        break;

                    case LICENSE_STATUS.EXPIRED:
                        setMessage('❌ ERROR: La clave ha expirado. Contacte soporte para renovar.');
                        break;
                    case LICENSE_STATUS.HARDWARE_MISMATCH:
                        setMessage('❌ ERROR: La clave no fue generada para este equipo. ID de Hardware: ' + currentHwId);
                        break;
                    case LICENSE_STATUS.INVALID_SIGNATURE:
                        setMessage('❌ ERROR: Clave de Producto inválida. Verifique que no haya errores de tipeo.');
                        break;
                    case LICENSE_STATUS.ERROR:
                    default:
                        setMessage(`❌ ERROR: Validación fallida. Detalle: ${validationResult.error || 'Intente de nuevo.'}`);
                }
            } catch (error) {
                setMessage('Ocurrió un error inesperado durante la comunicación IPC.');
                console.error(error);
                // Aseguramos que el status sea ERROR si la comunicación falla
                validationResult.status = LICENSE_STATUS.ERROR; 
            } finally {
                // Solo detenemos el indicador de carga si la validación NO fue exitosa
                if (validationResult.status !== LICENSE_STATUS.VALID) { 
                    setIsLoading(false);
                }
            }
            
        } else {
            // Fallback de Desarrollo (Web/sin Electron)
            console.warn("API de Licencia no disponible. Simulando éxito para probar flujo de Login.");
            alert("La activación de licencias solo funciona dentro del contenedor Electron. Simulando éxito...");
            
            // Simulación de redirección exitosa
            setTimeout(() => {
                navigate('/Login'); 
            }, 1500);
        }
    };

    return (
        <div className='alineacioncss'>
            <div className="clase-centrado" style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
                <h2>Activación de Licencia</h2>
                <p style={{ fontSize: '0.8em', color: '#ddddddff' }}>Su ID de Hardware: <strong>{currentHwId}</strong> (Debe proporcionar este ID para generar su clave)</p>

                <input
                    className='input_Activa'
                    type="text"
                    value={keyInput}
                    onChange={(e) => setKeyInput(e.target.value)}
                    placeholder="Introduzca su Clave de Producto (JWT)"
                    style={{ width: '100%', padding: '10px', margin: '10px 0' }}
                    disabled={isLoading}
                />

                <button
                    className='boton_Act'
                    onClick={handleActivate}
                    disabled={isLoading || !keyInput}
                    style={{ padding: '10px 20px', cursor: 'pointer' }}
                >
                    {isLoading ? 'Cargando...' : 'Activar Licencia'}
                </button>

                <p style={{ marginTop: '20px', fontWeight: 'bold' }}>{message}</p>
            </div>
        </div>
    );
}

export default ActivationScreen;