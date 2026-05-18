import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; 

// URL del endpoint de Django para el inicio de sesión (Ajusta si es diferente)
const API_LOGIN_URL = 'http://127.0.0.1:8000/api/auth/login/';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        // Esto arroja un error claro si se usa incorrectamente, evitando el error 'undefined'.
        throw new Error('useAuth debe ser usado dentro de un AuthProvider.'); 
    }
    
    return context;
};

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    // 🔑 CLAVE: El estado del mensaje de estado
    const [statusMessage, setStatusMessage] = useState({ message: '', isError: false }); 
    const navigate = useNavigate();

    // 🔑 FUNCIÓN CLAVE: Llama a tu API de LOGIN y maneja la redirección con retraso
    // Cambiamos 'email' a 'name' para coincidir con tu componente Login
    const login = useCallback(async (name, password) => {
        setIsLoading(true);
        setStatusMessage({ message: '', isError: false }); // Limpiar mensajes anteriores
        try {
            // Usamos la URL real que definiste inicialmente
            const response = await axios.post(API_LOGIN_URL, { name, password }); 
            
            // Mapeo de datos del usuario (ajusta esto según la respuesta real de tu API)
            const user = {
                id: response.data.user_id,    
                name: response.data.name,
            };
            const token = response.data.token;

            // Almacenar token
            localStorage.setItem('authToken', token);

            // Mostrar mensaje de éxito antes de redirigir
            setStatusMessage({ message: '¡Inicio de sesión exitoso! Redirigiendo...', isError: false });

            // Retraso para que el usuario vea el mensaje
            await new Promise(resolve => setTimeout(resolve, 500));

            setCurrentUser(user);
            navigate('/dashboard'); // 🚀 REDIRECCIÓN AL DASHBOARD TRAS ÉXITO
            return true;
        } catch (error) {
            console.error('Error de login:', error.response || error);
            
            let errorMessage = "Error de conexión. Inténtalo de nuevo.";
            if (error.response && error.response.data) {
                // Intenta obtener errores específicos de credenciales
                errorMessage = error.response.data.detail || error.response.data.non_field_errors?.[0] || "Credenciales inválidas.";
            }

            setStatusMessage({ message: errorMessage, isError: true });
            throw error;
        } finally {
            setIsLoading(false);
        }
    }, [navigate]);

    // 🔑 FUNCIÓN CLAVE: Cierra sesión y limpia el token
    const logout = useCallback(() => {
        localStorage.removeItem('authToken');
        setCurrentUser(null);
        navigate('/Login'); // Redirigir al login
    }, [navigate]);

    // Lógica para verificar el token al cargar la app (opcional)
    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (token) {
            // Esto es una simulación. En producción, harías una llamada para validar el token.
            setCurrentUser({ id: 'local', name: 'Usuario Verificado' }); 
        }
        setIsLoading(false);
    }, []);

    const value = {
        currentUser,
        isAuthenticated: !!currentUser,
        login,
        logout,
        isLoading,
        // ✅ SOLUCIÓN: Agregando statusMessage y su setter al contexto
        statusMessage, 
        setStatusMessage 
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
