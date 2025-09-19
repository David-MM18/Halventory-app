import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import React, { useState } from 'react';
import Dashboard from './components/Dashboard/Dashboard.js';
import './CSS/Register.css';
import Setting from './components/Options/Settings/Setting';
import Menu from './components/Menu/Menu';
import InicioVentas from './components/VentasView/Inicio';
import PagoVentas from './components/VentasView/Pago';
import FinalizarVenta from './components/VentasView/Finalizar';

const DashboardView = () => {
  return (
    <div>
      <Menu />
      <div className="container-dashboard">
        <Dashboard />
      </div>
    </div>
  );
}

const Register = ({ onFormSubmit }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [passwordCamp, setPasswordCamp] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault(); // Previene el comportamiento por defecto del formulario

    // Aquí se recogen todos los datos del formulario
    const formData = { username, email, passwordCamp };
    console.log('Datos de registro:', formData);

    // Llama a la función del padre para notificar el envío
    onFormSubmit(formData);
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
            <label className="center-L" for="username">Nombre de Usuario</label>
            <input className="form-control" type="text"
              placeholder="Ingrese un nombre"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required />
          </div>
          <div className="form-group">
            <label className="center-L" for="email">Correo Electrónico</label>
            <input className="form-control"
              type="text"
              placeholder="Ingrese un correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required />
          </div>
          <div className="form-group">
            <label className="center-L" for="password">Contraseña</label>
            <input className="form-control" type="password"
              placeholder="Ingrese un nombre"
              value={passwordCamp}
              onChange={(e) => setPasswordCamp(e.target.value)} required />
          </div>
          <button className="button-submit" type="submit">Registrarse</button>
        </form>
      </div>

      <div className="container pot-top">
        <p className="center-p">¿Ya tienes una cuenta? <Link to="/Login" className="a-toping">Inicia sesión aquí</Link>.</p>
      </div>

      <div className="container-figure">
        <div className="triangle"></div>
      </div>

      <div className="container-figure figure-cuadrado">
        <div className="cuadrado"></div>
      </div>

      <div className="container-figure figure-circle">
        <div className="circle"></div>
      </div>

      <div className="container-figure figure-circle-2">
        <div className="circle"></div>
      </div>
    </div>
  );

}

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
            <label className="center-L" for="username">Nombre de Usuario</label>
            <input className="form-control" type="text"
              placeholder="Ingrese un nombre"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required />
          </div>
          <div className="form-group">
            <label className="center-L" for="password">Contraseña</label>
            <input className="form-control" type="password"
              placeholder="Ingrese un nombre"
              value={passwordCamp}
              onChange={(e) => setPasswordCamp(e.target.value)} required />
          </div>
          <button className="button-submit" type="submit">Iniciar sesión</button>
        </form>
      </div>

      <div className="container pot-top">
        <p className="center-p">¿No tienes una cuenta? <Link to="/Dashboard" className="a-toping" >Registrate ahora</Link>.</p>
      </div>

      <div className="container-figure">
        <div className="triangle"></div>
      </div>

      <div className="container-figure figure-cuadrado">
        <div className="cuadrado"></div>
      </div>

      <div className="container-figure figure-circle">
        <div className="circle"></div>
      </div>

      <div className="container-figure figure-circle-2">
        <div className="circle"></div>
      </div>
    </div>
  );
}

const Global = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/Register" element={<Register />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/" element={<Setting />} />
          <Route path='/acciones/venta'element={<InicioVentas />}/>
          <Route path='/acciones/Pago'element={<PagoVentas />}/>
          <Route path='/acciones/editar-venta' element={<PagoVentas />} />
          <Route path='/acciones/inventario' element={<FinalizarVenta />} />
          <Route path='/opciones/apariencia'/>
          <Route path='/opciones/configDB'/>
          <Route path='/opciones/preferencias'/>
          <Route path='/consulta/informes'/>
          <Route path='/consulta/clientes'/>
          <Route path='/consulta/pagos'/>
          <Route path='/consulta/actvidad'/>
          <Route path="/dashboard" element={<DashboardView />} />
        </Routes>
      </Router>
    </div>
  );
}

export default Global;
