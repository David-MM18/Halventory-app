
import { BrowserRouter as Link } from 'react-router-dom';
import './css/Register.css';
import React, { useState } from 'react';

const RegisterView = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [passwordCamp, setPasswordCamp] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault(); // Previene el comportamiento por defecto del formulario

        // Aquí se recogen todos los datos del formulario
        const formData = { username, email, passwordCamp };
        console.log('Datos de registro:', formData);

        // Limpia los campos después de que se envía el formulario
        setUsername('');
        setEmail('');
        setPasswordCamp('');
    };

    return (
        <div className='contenedor-principal'>
            <div className="container">
                <h1 className="center-p">Registro de Usuario</h1>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="center-L" htmlFor="username">Nombre de Usuario</label>
                        <input className="form-control" type="text"
                            placeholder="Ingrese un nombre"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required />
                    </div>
                    <div className="form-group">
                        <label className="center-L" htmlFor="email">Correo Electrónico</label>
                        <input className="form-control"
                            type="text"
                            placeholder="Ingrese un correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required />
                    </div>
                    <div className="form-group">
                        <label className="center-L" htmlFor="password">Contraseña</label>
                        <input className="form-control" type="password"
                            placeholder="Ingrese un nombre"
                            value={passwordCamp}
                            onChange={(e) => setPasswordCamp(e.target.value)} required />
                    </div>
                    <button className="button-submit" type="submit">Registrarse</button>
                </form>
            </div>

            <div class="container pot-top">
                <p class="center-p">¿Ya tienes una cuenta? <Link to="/App_l" className="a-toping">Inicia sesión aquí</Link>.</p>
            </div>

            <div class="container-figure">
                <div class="triangle"></div>
            </div>

            <div class="container-figure figure-cuadrado">
                <div class="cuadrado"></div>
            </div>

            <div class="container-figure figure-circle">
                <div class="circle"></div>
            </div>

            <div class="container-figure figure-circle-2">
                <div class="circle"></div>
            </div>
        </div>
    );
};
export default RegisterView;
