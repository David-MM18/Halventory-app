import React, { useState, useRef, useEffect, useCallback } from 'react';
// 🛑 Importaciones de React Router DOM
import { 
    NavLink as RouterNavLink,  
    useNavigate 
} from 'react-router-dom';
import './css/Menu.css'; 
import {
    Menu, X, Bell, LayoutDashboard, MoreVertical, Settings,
    Search, Package, Pencil, Palette, CreditCard, History,
    Truck, ShoppingCart, Database, Cog, Users, BarChart3,
    LogOut, UserCircle, User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';

// 🔑 CLAVE: Importar tu hook de autenticación real
// import { useAuth } from './context/AuthContext'; 

// 🛑 MOCK TEMPORAL DE useAuth (Reemplazar con la importación de arriba)
/*const useAuth = () => {
    // ESTADO TEMPORAL PARA DEMOSTRAR EL FUNCIONAMIENTO DEL MENÚ
    const [user, setUser] = useState({ id: 123, name: 'Demo User' });
    const navigate = useNavigate();

    return {
        currentUser: user,
        logout: () => {
            setUser(null);
            navigate('/login');
        },
        login: () => { 
            setUser({ id: 456, name: 'Logged In' });
            navigate('/dashboard');
        }
    };
};*/

// ---------------------------------------------------------------------
// --- 1. Custom Hook for Sidebar Closure (Sin cambios) ---
// ---------------------------------------------------------------------
const useClickOutsideSidebar = (ref, callback, buttonRef) => {
    const callbackRef = useRef(callback);
    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                ref.current &&
                !ref.current.contains(event.target) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target)
            ) {
                callbackRef.current();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [ref, buttonRef]);
};



// ---------------------------------------------------------------------
// --- 3. Componente NavLink Adaptado para React Router DOM (Sin cambios) ---
// ---------------------------------------------------------------------
const NavLink = ({ to, className, children, title, onClick, ...props }) => {
    const handleClick = (e) => {
        if (onClick) {
            onClick(e, to); 
        }
    };
    return (
        <RouterNavLink
            to={to}
            className={({ isActive }) => {
                const baseClass = String(className || '');
                return `${baseClass} ${isActive ? 'active-link' : ''}`;
            }}
            title={title}
            onClick={handleClick}
            end 
            {...props}
        >
            {children}
        </RouterNavLink>
    );
};


// ---------------------------------------------------------------------
// --- 4. COMPONENTE: ProfileMenu ---
// ---------------------------------------------------------------------

/**
 * Componente para el botón de perfil y su menú desplegable.
 * @param {object} currentUser - Usuario del useAuth.
 * @param {function} handleLogout - Función de logout del useAuth.
 * @param {function} navigate - Función de navegación.
 */
const ProfileMenu = React.memo(({ currentUser, isOpen, onClick, menuRef, handleLogout, navigate }) => {
    
    const ProfileIcon = currentUser ? UserCircle : User;
    const profileImageUrl = currentUser?.profilePicUrl; 

    const onLogoutClick = () => {
        handleLogout(); // 🔑 Llama a la función de logout real (que limpia el token y cambia el estado)
        onClick(null); 
    };

    // 🛑 Función para navegar a la página de login
    const handleLoginClick = (e) => {
        e.preventDefault(); 
        onClick(null); 
        navigate('/login'); // Navega a la ruta de login
    };

    return (
        <div className='relative'>
            <button
                data-menu-name="profile" 
                onClick={(e) => { e.stopPropagation(); onClick('profile'); }}
                className={`menu-button ${isOpen ? 'isOpen z-10' : ''}`} 
                title={currentUser ? `Perfil: ${currentUser.name}` : 'Iniciar Sesión'}
            >
                {/* Contenedor de la foto de perfil o icono */}
                <div className='icon-profile'>
                    <div className="profile-picture-container">
                        <div className="profile-picture-img">
                            {profileImageUrl ? (
                                <img src={profileImageUrl} alt="Perfil" className="w-full h-full object-cover" />
                            ) : (
                                <ProfileIcon size={40} />
                            )}
                        </div>
                    </div>
                </div>
            </button>

            {/* Menú Desplegable de Perfil */}
            <ul ref={menuRef} className={`menu-list ${isOpen ? 'open' : ''} profile-menu-list`}>
                
                {currentUser ? (
                    <>
                        {/* Sección de Información del Usuario */}
                        <li className="p-2 border-b border-white-opacity-20 text-white font-semibold">
                            ID: {currentUser.id}
                            {currentUser.name && <span className="block text-sm opacity-75">{currentUser.name}</span>}
                        </li>
                        <NavLink to="/perfil" className="menu-item" title="Ver Perfil" onClick={(e) => onClick(null)}>
                            <User size={20} /> Ver Perfil
                        </NavLink>
                        <NavLink to="/ajustes" className="menu-item" title="Ajustes de Cuenta" onClick={(e) => onClick(null)}>
                            <Cog size={20} /> Ajustes
                        </NavLink>
                        <li className='w-full'>
                            <button 
                                onClick={onLogoutClick} 
                                className="menu-item w-full justify-start text-red-100 hover:text-red-500 hover:bg-white"
                                title="Cerrar Sesión"
                            >
                                <LogOut size={20} /> Cerrar Sesión
                            </button>
                        </li>
                    </>
                ) : (
                    // Botón para ir a Iniciar Sesión
                    <a href="/Login" className="menu-item" title="Iniciar Sesión" onClick={handleLoginClick}>
                        <UserCircle size={20} /> Iniciar Sesión
                    </a>
                )}
            </ul>
        </div>
    );
});


// ---------------------------------------------------------------------
// --- 5. Main Application Component ---
// ---------------------------------------------------------------------

const MenuApp = ({ children }) => {
    
    // 🔑 CAMBIO CLAVE: Consumir el hook de autenticación real
    const auth = useAuth(); 
    const { currentUser, logout: handleLogout } = auth; 
    const navigate = useNavigate(); 
    
    const [openMenu, setOpenMenu] = useState(null);
    const [isOpen, setIsOpen] = useState(false); 

    const sidebarRef = useRef(null);
    const buttonRef = useRef(null);

    const menuRefProfile = useRef(null); 
    const menuRefActions = useRef(null);
    const menuRefSearch = useRef(null);
    const menuRefOptions = useRef(null);

    const toggleSidebar = () => setIsOpen(prev => !prev);

    const handleMenuClick = useCallback((menuName) => {
        setOpenMenu(prevMenu => prevMenu === menuName ? null : menuName);
    }, []);

    const handleSubMenuItemClick = useCallback((e, path) => {
        setOpenMenu(null);
        if (window.innerWidth < 768) {
             setIsOpen(false);
        }
    }, []);

    const closeAll = useCallback(() => {
        setIsOpen(false);
        setOpenMenu(null);
    }, []);

    useClickOutsideSidebar(sidebarRef, closeAll, buttonRef);

    useEffect(() => {
        const handleOutsideMenuClick = (event) => {
            if (openMenu) {
                let currentRef;
                let currentButtonRef;

                if (openMenu === 'profile') {
                    currentRef = menuRefProfile.current;
                    currentButtonRef = document.querySelector(`[data-menu-name="profile"]`);
                } else if (openMenu === 'actions') {
                    currentRef = menuRefActions.current;
                    currentButtonRef = document.querySelector(`[data-menu-name="actions"]`);
                } else if (openMenu === 'search') {
                    currentRef = menuRefSearch.current;
                    currentButtonRef = document.querySelector(`[data-menu-name="search"]`);
                } else if (openMenu === 'options') {
                    currentRef = menuRefOptions.current;
                    currentButtonRef = document.querySelector(`[data-menu-name="options"]`);
                }
                
                const clickedButton = currentButtonRef && currentButtonRef.contains(event.target);

                if (currentRef && !currentRef.contains(event.target) && !clickedButton) {
                    setOpenMenu(null);
                }
            }
        };

        document.addEventListener('mousedown', handleOutsideMenuClick);
        return () => document.removeEventListener('mousedown', handleOutsideMenuClick);
    }, [openMenu]);

    return (
        <div className=' bg-gray-100 font-sans'>

            {/* --- Barra de Navegación Fija (Header) --- */}
            <header className="estilos-barra fixed top-4 left-4 h-16 z-40 flex items-center px-4 rounded-xl">
                <button
                    ref={buttonRef}
                    onClick={toggleSidebar}
                    className={`
                        w-12 h-12 rounded-full flex items-center justify-center 
                        text-white transition duration-300 ease-in-out
                        ${isOpen
                            ? 'bg-purple-500 hover:bg-purple-600 shadow-lg'
                            : 'bg-purple-600 hover:bg-purple-700 animate-subtle-pulse'
                        }
                        focus:outline-none focus:ring-4 focus:ring-purple-300 z-50
                    `}
                    aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>

                <h1 className="ml-4 text-xl font-semibold text-white-800">Sistema de Gestión</h1>
            </header>

            {/* --- Sidebar (Menú Lateral) --- */}
            <div
                ref={sidebarRef}
                className={`
                    fixed left-4 top-1/4 transform -translate-y-10
                    transition-transform duration-300 ease-in-out z-30
                    sidebar-width sidebar-purple rounded-xl shadow-2xl
                    ${isOpen ? 'translate-x-0' : '-translate-x-[calc(100%+16px)]'} 
                `}
            >
                <div className='p-4 flex flex-col items-center gap-4'>

                    {/* 🛑 1. PERFIL: Usa las funciones y el estado de AuthContext */}
                    <ProfileMenu
                        currentUser={currentUser} // Estado real del usuario
                        isOpen={openMenu === 'profile'}
                        onClick={handleMenuClick}
                        menuRef={menuRefProfile}
                        handleLogout={handleLogout} // Función de logout real
                        navigate={navigate} 
                    />

                    {/* Botón de Notificaciones */}
                    <div className="flex justify-center items-center">
                        <a href="#notifications" className="nav-item notification-button text-white text-opacity-70 hover:text-white">
                            <Bell size={20} />
                        </a>
                    </div>

                    <div className="sidebar-separator" />

                    {/* 2. Dashboard */}
                    <NavLink
                        to={"/dashboard"}
                        className="menu-button" 
                        title='Dashboard'
                        onClick={handleSubMenuItemClick} 
                    >
                        <LayoutDashboard size={20} />
                    </NavLink>

                    {/* 3. Acciones (Contenedor 'relative' para el botón y menú) */}
                    <div className='relative'> 
                        <button
                            data-menu-name="actions" 
                            onClick={(e) => { e.stopPropagation(); handleMenuClick('actions'); }}
                            className={`menu-button ${openMenu === 'actions' ? 'isOpen z-10' : ''}`} 
                            title='Acciones'
                        >
                            <MoreVertical size={20} />
                        </button>
                        <ul ref={menuRefActions} className={`menu-list ${openMenu === 'actions' ? 'open' : ''}`}>
                            <NavLink to="/acciones/venta" className="menu-item" title="Ventas" onClick={handleSubMenuItemClick}>
                                <ShoppingCart size={20} /> Venta
                            </NavLink>
                            <NavLink to="/acciones/editar-venta" className="menu-item" title="Editar Venta" onClick={handleSubMenuItemClick}>
                                <Pencil size={20} /> Editar Venta
                            </NavLink>
                            <NavLink to="/acciones/inventario" className="menu-item" title="Inventario" onClick={handleSubMenuItemClick}>
                                <Package size={20} /> Inventario
                            </NavLink>
                            <NavLink to="/acciones/proveedores" className="menu-item" title="Proveedores" onClick={handleSubMenuItemClick}>
                                <Truck size={20} /> Proveedores
                            </NavLink>
                        </ul>
                    </div>

                    {/* 4. Consulta (Contenedor 'relative' para el botón y menú) */}
                    <div className='relative'>
                        <button
                            data-menu-name="search" 
                            onClick={(e) => { e.stopPropagation(); handleMenuClick('search'); }}
                            className={`menu-button ${openMenu === 'search' ? 'isOpen z-10' : ''}`}
                            title='Consultar'
                        >
                            <Search size={20} />
                        </button>
                        <ul ref={menuRefSearch} className={`menu-list ${openMenu === 'search' ? 'open' : ''}`}>
                            <NavLink to="/consulta/informes" className="menu-item" title="Informes" onClick={handleSubMenuItemClick}>
                                <BarChart3 size={20} /> Informes
                            </NavLink>
                            <NavLink to="/consulta/clientes" className="menu-item" title="Clientes" onClick={handleSubMenuItemClick}>
                                <Users size={20} /> Clientes
                            </NavLink>
                            <NavLink to="/consulta/pagos" className="menu-item" title="Pagos" onClick={handleSubMenuItemClick}>
                                <CreditCard size={20} />Pagos
                            </NavLink>
                            <NavLink to="/consulta/actvidad" className="menu-item" title="Actividad" onClick={handleSubMenuItemClick}>
                                <History size={20} />Actividad
                            </NavLink>
                        </ul>
                    </div>

                    {/* 5. Opciones (Contenedor 'relative' para el botón y menú) */}
                    <div className='relative'>
                        <button
                            data-menu-name="options" 
                            onClick={(e) => { e.stopPropagation(); handleMenuClick('options'); }}
                            className={`menu-button ${openMenu === 'options' ? 'isOpen z-10' : ''}`}
                            title='Opciones'
                        >
                            <Settings size={20} />
                        </button>
                        <ul ref={menuRefOptions} className={`menu-list ${openMenu === 'options' ? 'open' : ''} menu-list-align-bottom`}>
                            <NavLink to="/opciones/apariencia" className="menu-item" title="Apariencia" onClick={handleSubMenuItemClick}>
                                <Palette size={20} /> Apariencia
                            </NavLink>
                            <NavLink to="/opciones/configDB" className="menu-item" title="Base de datos" onClick={handleSubMenuItemClick}>
                                <Database size={20} /> Base de datos
                            </NavLink>
                            <NavLink to="/opciones/preferencias" className="menu-item" title="Preferencias" onClick={handleSubMenuItemClick}>
                                <Cog size={20} /> Preferencias
                            </NavLink>
                        </ul>
                    </div>
                </div>
            </div>

            {/* --- Overlay Oscuro para Móviles --- */}
            <div
                className={`fixed inset-0 bg-black transition-opacity duration-300 z-20 ${isOpen ? 'opacity-50 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={closeAll}
            />

            {/* --- Contenido Principal --- */}
            <main className="pt-10 transition-all duration-300 ease-in-out">
                {children}
            </main>
        </div>
    );
};

export default MenuApp;