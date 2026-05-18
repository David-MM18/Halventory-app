import React, { useState, useEffect } from 'react';
import ActivationScreen from '../ActivationScreen';
import { loadAndValidateLocalLicense } from '../../utils/storageHandlers';
import Login from '../Login/Login'; // Tu aplicación real

function Validación() {
    const [licenseValid, setLicenseValid] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLicense = async () => {
            const result = await loadAndValidateLocalLicense();
            if (result.isValid) {
                setLicenseValid(true);
            }
            setLoading(false);
        };
        checkLicense();
    }, []);

    if (loading) {
        return <div>Cargando y verificando licencia...</div>;
    }

    if (!licenseValid) {
        // Muestra la pantalla de activación si no hay licencia válida
        return <ActivationScreen onLicenseValid={() => setLicenseValid(true)} />;
    }

    // Muestra la aplicación principal
    return <Login />;
}

export default Validación;