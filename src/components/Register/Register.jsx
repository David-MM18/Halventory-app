import React, { useState, useCallback, useEffect } from 'react';
import { Link} from 'react-router-dom';
import './css/Register.css';
import axios from 'axios';

// URL base de la API (Ajusta la URL si es necesario)
// ASUMIMOS que la ruta es http://127.0.0.1:8000/api/auth/
const API_BASE_URL = 'http://127.0.0.1:8000/api/auth/';
const API_REGISTER_URL = `${API_BASE_URL}register/`;
// 🛑 URL para obtener las posiciones desde el nuevo endpoint
const API_POSITIONS_URL = `${API_BASE_URL}positions/`; 

// --- COMPONENTE CUSTOM SELECT (Simula el Select nativo con estilos avanzados) ---
const CustomSelect = ({ label, value, onChange, options, disabled, placeholder }) => {
    const [isOpen, setIsOpen] = useState(false);

    // Encuentra el nombre del valor seleccionado
    const selectedOption = options.find(opt => opt.id === value);
    // 🛑 Usamos 'position' ya que es la propiedad que retorna el API de Django
    const displayValue = selectedOption ? selectedOption.position : placeholder;

    // Maneja la selección de una opción
    const handleOptionClick = useCallback((optionId) => {
        onChange(optionId);
        setIsOpen(false);
    }, [onChange]);
    
    // Filtra las opciones para no incluir el placeholder en la lista desplegable si ya hay una selección
    const visibleOptions = options.filter(opt => opt.id !== '');

    // Cierra el select al hacer clic fuera (Blur)
    const handleBlur = (e) => {
        // Verifica si el foco se mueve fuera del contenedor del custom select
        if (!e.currentTarget.contains(e.relatedTarget)) {
             // Usamos un pequeño delay para permitir clics en las opciones
            setTimeout(() => setIsOpen(false), 200);
        }
    };

    return (
        // Añadimos tabIndex para que el div pueda recibir eventos de foco/blur
        <div className="custom-select-container" onBlur={handleBlur} tabIndex={-1}>
            <label className="center-L" htmlFor="id_position">{label}</label>
            
            {/* Campo de visualización principal (simula el select cerrado) */}
            <div
                className={`custom-select-trigger form-select ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
                onClick={() => !disabled && setIsOpen(!isOpen)}
                role="button"
                aria-expanded={isOpen}
                tabIndex={0}
            >
                {/* Muestra el nombre del cargo o el placeholder */}
                <span className={`select-value ${value === '' ? 'placeholder-style' : ''}`}>
                    {displayValue}
                </span>
                {/* Flecha de despliegue con animación de giro */}
                <span className={`select-arrow ${isOpen ? 'rotate-180' : ''}`}>
                    &#9660; {/* Icono de flecha hacia abajo */}
                </span>
            </div>

            {/* Lista de Opciones Desplegable con animación suave, redonda y transparente */}
            <ul className={`custom-options-list ${isOpen ? 'is-open' : ''}`}>
                {visibleOptions.map((option) => (
                    <li
                        key={option.id}
                        className={`custom-option ${option.id === value ? 'selected' : ''}`}
                        onClick={() => handleOptionClick(option.id)}
                    >
                        {option.position} {/* Usamos la propiedad 'position' */}
                    </li>
                ))}
            </ul>
        </div>
    );
};
// --- FIN COMPONENTE CUSTOM SELECT ---


// Componente para manejar mensajes
const MessageDisplay = ({ message, isError }) => {
    if (!message) return null;
    const baseClasses = "p-3 rounded-xl shadow-lg mt-4 text-center font-semibold";
    const classes = isError 
        ? "bg-red-500 text-white" 
        : "bg-green-500 text-white";
    
    return <div className={`${baseClasses} ${classes}`}>{message}</div>;
};

// Componente principal renombrado a App
const Register = ({ onRegistrationSuccess }) => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [passwordCamp, setPasswordCamp] = useState('');
    // Almacenamos el ID de la posición seleccionada
    const [idPosition, setIdPosition] = useState(''); 
    
    const [isLoading, setIsLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState({ message: null, isError: false });

    // ESTADO PARA CARGAR LAS POSICIONES DESDE EL API
    const [positions, setPositions] = useState([
        { id: '', position: 'Cargando cargos...' } 
    ]);
    const [isPositionsLoading, setIsPositionsLoading] = useState(true);

    // EFECTO para cargar los cargos al iniciar el componente
    useEffect(() => {
        const fetchPositions = async () => {
            try {
                const response = await axios.get(API_POSITIONS_URL);
                
                // Los datos vienen como [{id: 1, position: 'Gerente'}, ...]
                const fetchedPositions = response.data;
                
                // Añade el placeholder al inicio de la lista
                const finalPositions = [{ id: '', position: 'Selecciona un cargo' }, ...fetchedPositions];
                
                setPositions(finalPositions);
                setIsPositionsLoading(false);

            } catch (error) {
                console.error('Error al cargar las posiciones:', error);
                setPositions([{ id: '', position: 'Error al cargar cargos' }]);
                setIsPositionsLoading(false);
                setStatusMessage({ 
                    message: "No se pudieron cargar los cargos. Verifique que la API de posiciones esté activa en " + API_POSITIONS_URL, 
                    isError: true 
                });
            }
        };

        fetchPositions();
    }, []); 

    const handleSubmit = async (event) => {
        event.preventDefault(); 
        setIsLoading(true);
        setStatusMessage({ message: null, isError: false });

        if (!idPosition) {
            setStatusMessage({ message: "Por favor, selecciona un cargo (posición).", isError: true });
            setIsLoading(false);
            return;
        }

        const formData = { 
            name: username, 
            email: email, 
            password: passwordCamp,
            // 🛑 Enviamos el ID de la posición, que es lo que espera el Serializer de Django
            id_position: idPosition, 
        };

        try {
            const response = await axios.post(API_REGISTER_URL, formData);
            
            setStatusMessage({ 
                message: response.data.message || "Registro exitoso. Serás redirigido.", 
                isError: false 
            });

            // Limpia los campos
            setUsername('');
            setEmail('');
            setPasswordCamp('');
            setIdPosition('');
            

        } catch (error) {
            console.error('Error durante el registro:', error.response || error);
            
            let errorMessage = "Error desconocido al registrar el usuario.";

            if (error.response && error.response.data) {
                const data = error.response.data;
                const errors = Object.keys(data).map(key => {
                    const fieldName = key === 'name' ? 'Nombre de usuario' : 
                                      key === 'id_position' ? 'Posición' : key;
                    // Se manejan los errores de validación de Django
                    return `${fieldName}: ${data[key].join(' ')}`;
                });
                errorMessage = errors.join(' | ');
            } else if (error.code === 'ERR_NETWORK') {
                errorMessage = "Error de red: No se pudo conectar con el servidor.";
            }

            setStatusMessage({ message: errorMessage, isError: true });

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className='contenedor-principal'>
            <div className="container">
                <h1 className="center-p edit-h1-size">Registro de Usuario</h1>
                
                <MessageDisplay 
                    message={statusMessage.message} 
                    isError={statusMessage.isError} 
                />

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="center-L" htmlFor="username">Nombre de Usuario</label>
                        <input className="form-control" type="text"
                            placeholder="Ingrese un nombre"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>
                    <div className="form-group">
                        <label className="center-L" htmlFor="email">Correo Electrónico</label>
                        <input className="form-control"
                            type="email" 
                            placeholder="Ingrese un correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>
                    
                    {/* 🛑 Uso del CustomSelect con datos cargados dinámicamente */}
                    <div className="form-group">
                        <CustomSelect
                            label="Cargo/Posición"
                            value={idPosition}
                            onChange={setIdPosition}
                            options={positions}
                            // Deshabilita si está cargando o si el registro está en curso
                            disabled={isLoading || isPositionsLoading}
                            placeholder={isPositionsLoading ? 'Cargando cargos...' : 'Selecciona un cargo'}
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
                        // Deshabilita si está cargando, si la lista de posiciones no ha terminado o si no se ha seleccionado un cargo
                        disabled={isLoading || isPositionsLoading || !idPosition} 
                    >
                        {isLoading ? 'Registrando...' : 'Registrarse'}
                    </button>
                </form>
            </div>

            <div className="container container-bottom">
                <p className="center-p">
                    ¿Ya tienes una cuenta? <Link to="/Login" className="a-toping" >Inicia sesión aquí</Link>.
                </p>
            </div>

            {/* Figuras de fondo 
            <div className="container-figure"> <div className="triangle"></div> </div>
            <div className="container-figure figure-cuadrado"> <div className="cuadrado"></div> </div>
            <div className="container-figure figure-circle"> <div className="circle"></div> </div>
            <div className="container-figure figure-circle-2"> <div className="circle"></div> </div>*/}
        </div>
    );
};

export default Register;
