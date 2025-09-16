import React, { useState } from 'react';
import './css/Login.css';
import { BrowserRouter as Link } from 'react-router-dom';

const Login = ({ onFormSubmit }) => {
  const [username, setUsername] = useState('');
  const [passwordCamp, setPasswordCamp] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault(); // Previene el comportamiento por defecto del formulario

    // Aquí se recogen todos los datos del formulario
    const formData = { username, passwordCamp };
    console.log('Datos de registro:', formData);

    // Llama a la función del padre para notificar el envío
    onFormSubmit(formData);
    // Limpia los campos después de que se envía el formulario
    setUsername('');
    setPasswordCamp('');
  };

  return (
    <div>
      <div className="container">
        <h1 className="center-p">Inicio de sesión</h1>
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
            <label className="center-L" htmlFor="password">Contraseña</label>
            <input className="form-control" type="password"
              placeholder="Ingrese un nombre"
              value={passwordCamp}
              onChange={(e) => setPasswordCamp(e.target.value)} required />
          </div>
          <button className="button-submit" type="submit">Iniciar sesión</button>
        </form>
      </div>

      <div class="container pot-top">
        <p class="center-p">¿No tienes una cuenta? <Link to="/Dashboard" className="a-toping" >Registrate ahora</Link>.</p>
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
}

export default Login;