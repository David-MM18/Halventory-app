import React, { useState, useEffect, useCallback } from 'react'; // 🚨 useCallback añadido
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import './css/Login.css';

// Componente para manejar mensajes (Optimizamos con React.memo)
const MessageDisplay = React.memo(({ message, isError }) => { // 🚨 Optimización 1: Memoización
    if (!message) return null;
    const baseClasses = "p-3 rounded-xl shadow-lg mt-4 mb-4 text-center font-semibold";
    const classes = isError 
        ? "bg-red-500 text-white" 
        : "bg-green-500 text-white";
    
    return <div className={`${baseClasses} ${classes}`}>{message}</div>;
});

// 🛑 Ya no se necesita la prop 'onLoginSuccess'
const Login = () => {
    
    const { 
        login,           
        statusMessage,   
        isLoading,       
        isAuthenticated, 
        setStatusMessage 
    } = useAuth(); 

    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [passwordCamp, setPasswordCamp] = useState('');
    
    // 2. Redirigir si ya está autenticado o limpiar mensajes al cargar
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard'); 
        }
        // Limpiar el mensaje de estado al entrar a la página
        setStatusMessage({ message: null, isError: false });
    }, [isAuthenticated, navigate, setStatusMessage]);

    // 🚨 Optimizacion 2: Memoizar el handler
    const handleSubmit = useCallback(async (event) => {
        event.preventDefault(); 
        
        try {
            await login(name, passwordCamp);
            
            // Si el login fue exitoso y el AuthContext maneja la redirección con un delay,
            // limpiar los campos inmediatamente puede ser un detalle visual.
            // Si prefieres que persistan hasta la redirección, comenta las siguientes dos líneas.
            setName('');
            setPasswordCamp('');

        } catch (error) {
            console.log("Error de login manejado por el AuthContext.");
        }
    }, [login, name, passwordCamp]); // 🚨 Dependencias actualizadas para useCallback

    return (
        <div className='contenedor-principal-login'>
            {/* ... Contenido (sin cambios) ... */}
            <div className="container-login">
                <h1 className="center-p edit-h1-size">Inicio de sesión</h1>
                
                <MessageDisplay 
                    message={statusMessage.message} 
                    isError={statusMessage.isError} 
                />

                <form onSubmit={handleSubmit}>
                    {/* ... Inputs y Botón (sin cambios) ... */}
                    <div className="form-group">
                        <label className="center-L" htmlFor="name">Nombre de Usuario</label>
                        <input className="form-control" type="text"
                            placeholder="Ingrese su nombre"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>
                    <div className="form-group">
                        <label className="center-L" htmlFor="password">Contraseña</label>
                        <input className="form-control" type="password"
                            placeholder="Ingrese su contraseña"
                            value={passwordCamp}
                            onChange={(e) => setPasswordCamp(e.target.value)} 
                            required 
                            disabled={isLoading}
                        />
                    </div>
                    <button 
                        className="button-submit" 
                        type="submit"
                        disabled={isLoading} 
                    >
                        {isLoading ? 'Verificando...' : 'Iniciar sesión'}
                    </button>
                </form>
            </div>

            {/* ... Links y Figuras de fondo (sin cambios) ... */}
            <div className="container-login redirect-register">
                <p className="center-p">
                    ¿No tienes una cuenta? <Link to="/Register" className="a-toping" >Regístrate ahora</Link>.
                </p>
            </div>

            {/* Figuras de fondo: EL FOCO DE LA OPTIMIZACIÓN 
            <div className="container-figure"> <div className="triangle"></div> </div>
            <div className="container-figure figure-cuadrado"> <div className="cuadrado"></div> </div>
            <div className="container-figure figure-circle"> <div className="circle"></div> </div>
            <div className="container-figure figure-circle-2"> <div className="circle"></div> </div>*/}
        </div>
    );
};

export default Login;