import React, { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { MdDashboard } from 'react-icons/md';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { FaCog, FaShoppingCart, FaSearch, FaBox, 
        FaEdit, FaPalette, FaCreditCard, FaHistory} from 'react-icons/fa';
import { GoDatabase, GoGear, GoPerson, GoGraph } from 'react-icons/go';
import './css/Menu.css';

const useClickOutside = (ref, callback) => {
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                callback();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [ref, callback]);
};

const Menu = () => {
    const [openMenu, setOpenMenu] = useState(null);
    const menuRef = useRef(null);
    

    useClickOutside(menuRef, () => setOpenMenu(null));

    const handleMenuClick = (menuName) => {
        setOpenMenu(openMenu === menuName ? null : menuName);
    };

    return (
        <header className="container-header">
            <div className="menu-container" ref={menuRef}>
                {/* Botón de Dashboard - Es un enlace directo, por eso usa NavLink */}
                <NavLink
                    to={"/dashboard"}
                    className={({ isActive }) => `menu-button ${isActive ? 'active-link' : ''}`}
                    title='Dashboard'
                >
                    <MdDashboard className='svg-dash' size={20} />
                </NavLink>

                {/* Botón de Acciones - Es para abrir un menú, por eso usa Button */}
                <button
                    onClick={() => handleMenuClick('actions')}
                    className={`menu-button ${openMenu === 'actions' ? 'isOpen' : ''}`}
                    title='Acciones'
                >
                    <BsThreeDotsVertical size={20} />
                </button>
                <ul className={`menu-list ${openMenu === 'actions' ? 'open' : ''}`}>
                    <NavLink to="/acciones/venta" className="menu-item" title="Ventas">
                        <FaShoppingCart size={24} /> Venta
                    </NavLink>
                    <NavLink to="/acciones/editar-venta" className="menu-item" title="Editar Venta">
                        <FaEdit size={24} /> Editar Venta
                    </NavLink>
                    <NavLink to="/acciones/inventario" className="menu-item" title="Opciones">
                        <FaBox size={24} /> Inventario
                    </NavLink>
                </ul>

                {/* Botón de Opciones - Es para abrir un menú, por eso usa Button */}
                <button
                    onClick={() => handleMenuClick('options')}
                    className={`menu-button ${openMenu === 'options' ? 'isOpen' : ''}`}
                    title='Opciones'
                >
                    <FaCog size={20} />
                </button>
                <ul className={`menu-list ${openMenu === 'options' ? 'open' : ''}`}>
                    <NavLink to="/opciones/apariencia" className="menu-item" title="Opción 1">
                        <FaPalette size={24} /> Apariencia
                    </NavLink>
                    <NavLink to="/opciones/configDB" className="menu-item" title="Opción 2">
                        <GoDatabase size={24} /> Base de datos
                    </NavLink>
                    <NavLink to="/opciones/preferencias" className="menu-item" title="Opción 3">
                        <GoGear size={24} /> Preferencias
                    </NavLink>
                </ul>

                {/* Botón de Consulta - Es para abrir un menú, por eso usa Button */}
                <button
                    onClick={() => handleMenuClick('search')}
                    className={`menu-button ${openMenu === 'search' ? 'isOpen' : ''}`}
                    title='Consultar'
                >
                    <FaSearch size={24} />
                </button>
                <ul className={`menu-list ${openMenu === 'search' ? 'open' : ''}`}>
                    <NavLink to="/consulta/informes" className="menu-item" title="Opción 1">
                        <GoGraph size={24} /> Informes
                    </NavLink>
                    <NavLink to="/consulta/clientes" className="menu-item" title="Opción 2">
                        <GoPerson size={24} /> Clientes
                    </NavLink>
                    <NavLink to="/consulta/pagos" className="menu-item" title="Opción 3">
                        <FaCreditCard size={24} />Pagos
                    </NavLink>
                    <NavLink to="/consulta/actvidad" className="menu-item" title="Opción 4">
                        <FaHistory size={24} />Actividad
                    </NavLink>
                </ul>
            </div>
        </header>
    );
};

export default Menu;