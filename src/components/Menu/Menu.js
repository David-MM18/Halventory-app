import React, { useState } from 'react';
import './css/Menu.css';

const Menu = () => {
  // Estado para controlar la visibilidad del menú desplegable.
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const toggleDashboard = () => {
    setIsActive(!isActive);
  };

  const toggOption = () => {
    setIsActive(!isActive);
  }

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="container-header">
      <div className="menu-container">
        <button onClick={toggleDashboard} className={`menu-button ${isActive ? 'isActive' : ''} `}>
          Dashboard
        </button>
        <button onClick={toggleMenu} className={`menu-button ${isOpen ? 'isOpen' : ''}`}>
          Inventario
        </button>
        
        <button onClick={toggOption} className={`menu-button ${isActive ? 'isOpen' : ''}`}>
          Opciones
        </button>
        <button onClick={toggleMenu} className={`menu-button ${isActive ? 'isOpen' : ''}`}>
          Menú de Opciones
        </button>

        {/* Agrega la clase 'open' si el estado isOpen es true */}
        <ul className={`menu-list ${isOpen ? 'open' : ''}`}>
          <li className="menu-item">Opción 1</li>
          <li className="menu-item">Opción 2</li>
          <li className="menu-item">Opción 3</li>
        </ul>
      </div>
    </header>

  );
}
export default Menu;