import './MetodoPago.css';
import React, { useState, useEffect } from 'react';
import { FaCreditCard, FaPaypal, FaDollarSign } from 'react-icons/fa';
import { SiZelle } from 'react-icons/si';

// Función para simular la llamada a una API
const obtenerMetodosDePago = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 'tarjeta', nombre: 'Tarjeta de Crédito', icono: <FaCreditCard size={20}/> },
        { id: 'paypal', nombre: 'PayPal', icono: <FaPaypal size={20}/> },
        { id: 'zelle', nombre: 'Zelle', icono: <SiZelle size={20}/> },
        { id: 'efectivo', nombre: 'Efectivo', icono: <FaDollarSign size={20}/> },
      ]);
    }, 1500);
  });
};

export const MetodoPago = () => {
  const [metodos, setMetodos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  // Nuevo estado para guardar el método seleccionado
  const [metodoSeleccionado, setMetodoSeleccionado] = useState(null);

  useEffect(() => {
    const fetchMetodos = async () => {
      try {
        const respuesta = await obtenerMetodosDePago();
        setMetodos(respuesta);
      } catch (err) {
        setError('No se pudieron cargar los métodos de pago. Intenta de nuevo más tarde.');
        console.error(err);
      } finally {
        setCargando(false);
      }
    };
    fetchMetodos();
  }, []);

  // Función para manejar el cambio de selección
  const handleSeleccion = (metodoId) => {
    setMetodoSeleccionado(metodoId);
  };

  if (cargando) {
    return <div className="estado-mensaje">Cargando métodos de pago...</div>;
  }

  if (error) {
    return <div className="estado-mensaje error">{error}</div>;
  }

  return (
    <div className="metodos-container">
      <h2>Métodos de Pago</h2>
      <ul className="metodos-lista">
        {metodos.map((metodo) => (
          <li key={metodo.id} className="metodo-item">
            <label className="metodo-label">
              <input 
                type="radio"
                name="metodo-pago" // Este nombre agrupa todos los botones de radio
                value={metodo.id}
                checked={metodoSeleccionado === metodo.id}
                onChange={() => handleSeleccion(metodo.id)}
              />
              <span className="metodo-personalizado"></span>
              <span className="metodo-icono">{metodo.icono}</span>
              <span className="metodo-nombre">{metodo.nombre}</span>
            </label>
          </li>
        ))}
      </ul>
      
    </div>
  );
};

export default MetodoPago;