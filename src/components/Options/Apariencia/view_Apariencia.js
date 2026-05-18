import './css/style_Apariencia.css'; // Estilos específicos para este componente
import React, { useState, useEffect } from 'react';
import MenuApp from '../../Menu/Menu';
import { Moon, Droplets, Palette, Image as ImageIcon, Eye, Zap, LayoutList, Tag, Check, Sun, Monitor, Menu } from 'lucide-react';

// --- Componente de Switch (Toggle) Estilo Moderno ---
const ToggleSwitch = ({ id, label, checked, onChange, disabled = false, icon: IconComponent, description }) => {
    return (
        <div className={`flex items-start justify-between py-3 transition-opacity duration-300 ${disabled ? 'opacity-50' : 'opacity-100'}`}>
            <label htmlFor={id} className="flex flex-col cursor-pointer max-w-[75%]">
                <span className="texto-color text-base font-medium text-gray-900 dark:text-gray-100 flex items-center mb-0.5">
                    {IconComponent && <IconComponent className="w-4 h-4 mr-3 text-gray-500 dark:text-gray-400" />}
                    {label}
                </span>
                {description && (
                    <p className="texto-color text-xs text-gray-500 dark:text-gray-400 ml-7 mt-0.5">{description}</p>
                )}
            </label>

            <div className="flex items-center pt-1">
                <input
                    type="checkbox"
                    id={id}
                    className="sr-only"
                    checked={checked}
                    onChange={onChange}
                    disabled={disabled}
                />
                <div
                    // Contenedor del switch con color de fondo y animación
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 shadow-inner ${checked && !disabled
                        ? 'bg-accent-color' // Usa la variable CSS para el color de acento
                        : 'bg-gray-200 dark:bg-gray-700'
                        } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    style={checked && !disabled ? { backgroundColor: 'var(--accent-color)' } : {}}
                    onClick={() => !disabled && onChange({ target: { checked: !checked } })}
                >
                    <span
                        // El 'punto' o slider del switch
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ease-in-out shadow ${checked ? 'translate-x-5' : 'translate-x-1'
                            }`}
                    ></span>
                </div>
            </div>
        </div>
    );
};

// --- Componente de Tarjeta de Selección de Tema/Color ---
const ThemeCard = ({ theme, isSelected, onSelect, accentColor }) => {
    let label = 'Predeterminado';
    let mainColor = '#6B47C3'; // Azul por defecto
    let secondaryColor = '#f9fafb';

    switch (theme) {
        case 'warm':
            label = 'Cálido (Tierra)';
            mainColor = '#f97316'; // Naranja
            secondaryColor = '#fef3c7'; // Amarillo pálido
            break;
        case 'cool':
            label = 'Frío (Cielo)';
            mainColor = '#06b6d4'; // Cyan
            secondaryColor = '#e0f2f1'; // Azul claro
            break;
        case 'mono':
            label = 'Minimalista';
            mainColor = '#4b5563'; // Gris oscuro
            secondaryColor = '#e5e7eb'; // Gris claro
            break;
        default:
            // Default theme
            break;
    }

    return (
        <div
            onClick={() => onSelect(theme, mainColor)}
            className={`flex-shrink-0 w-full h-24 shadow-lg rounded-xl overflow-hidden cursor-pointer transition-all duration-300 
                border-2 ${isSelected ? 'border-primary-accent' : 'border-gray-200 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600'}`}
            style={{
                transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                borderColor: isSelected ? mainColor : undefined,
            }}
        >
            <div className="flex flex-row h-full">
                {/* 1/4 Color de Acento */}
                <div className="w-1/4 h-full" style={{ backgroundColor: mainColor }}>
                    {isSelected && (
                        <div className="flex justify-center items-center h-full">
                            <Check className="w-5 h-5 text-white font-bold" />
                        </div>
                    )}
                </div>
                {/* 3/4 Preview de Tarjeta */}
                <div className={`w-3/4 h-full flex flex-col justify-center px-3 ${secondaryColor === '#f9fafb' ? 'bg-white dark:bg-gray-800' : ''}`} style={{ backgroundColor: secondaryColor }}>
                    <span className="texto-color text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{label}</span>
                    <div className="mt-1 flex space-x-1">
                        <div className="w-4 h-4 rounded-full bg-gray-400"></div>
                        <div className="w-8 h-4 rounded bg-gray-300"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Componente Principal de la Aplicación ---
const Apariencia = () => {
    // --- State Management ---
    const [isSystemSync, setIsSystemSync] = useState(true);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [accentColor, setAccentColor] = useState('#6B47C3'); // Azul por defecto
    const [isHighContrast, setIsHighContrast] = useState(false);
    const [showCompactMode, setShowCompactMode] = useState(false);
    const [navBarPosition, setNavBarPosition] = useState('left'); // Default a lateral para gestión
    const [selectedTheme, setSelectedTheme] = useState('default');

    // --- Hooks de Efecto ---

    // 1. Manejo del Tema y Sincronización
    useEffect(() => {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

        const applyTheme = (dark) => {
            if (dark) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
            setIsDarkMode(dark);
        };

        if (isSystemSync) {
            applyTheme(prefersDark.matches);
            const handler = (e) => applyTheme(e.matches);
            prefersDark.addEventListener('change', handler);
            return () => prefersDark.removeEventListener('change', handler);
        } else {
            applyTheme(isDarkMode);
        }

    }, [isSystemSync, isDarkMode]);

    // 2. Aplicar Color de Acento (CSS Variable)
    useEffect(() => {
        document.documentElement.style.setProperty('--accent-color', accentColor);
    }, [accentColor]);

    // 3. Manejo de Alto Contraste y Modo Compacto
    useEffect(() => {
        // Alto Contraste
        if (isHighContrast) {
            document.documentElement.classList.add('high-contrast');
        } else {
            document.documentElement.classList.remove('high-contrast');
        }
        // Modo Compacto (Ajusta espaciado global para densidad de datos)
        if (showCompactMode) {
            document.documentElement.classList.add('compact-mode');
        } else {
            document.documentElement.classList.remove('compact-mode');
        }
    }, [isHighContrast, showCompactMode]);


    // --- Handlers ---

    const handleAccentColorChange = (e) => {
        setAccentColor(e.target.value);
        setSelectedTheme('custom'); // Marca como tema personalizado
    };

    const handleThemeSelection = (theme, color) => {
        setSelectedTheme(theme);
        setAccentColor(color);
    };

    const handleUploadWallpaper = () => {
        // En una app de gestión, esto podría ser para el fondo del dashboard, no del cuerpo.
        alert('Simulación: Se abre el selector para fondo de dashboard (No implementado)');
    };


    // --- Renderizado ---
    return (

        <MenuApp>

            {/* Encabezado */}
            <div className='bloque-contenido'>
                <h1 className="texto-color text-4xl font-extrabold text-gray-900 dark:text-gray-50 mb-4">
                    Configuración de Apariencia
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mb-10 text-lg">
                    Personaliza la interfaz de usuario para optimizar tu flujo de trabajo de gestión.
                </p>

                <div className="bloque-contenido-opciones grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* --- COLUMNA 1: Tema, Colores y Layout --- */}
                    <div className="bg-card-light dark:bg-card-dark rounded-xl card-shadow p-6 space-y-4 h-fit">
                        <h2 className="texto-color text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center">
                            <Palette className=" w-5 h-5 mr-3 text-accent-color" /> Apariencia Global
                        </h2>

                        {/* 1. Modo Oscuro/Claro (Selector de 3 vías: Monitor, Sol, Luna) */}
                        <div className="py-3">
                            <span className="texto-color text-base font-medium text-gray-900 dark:text-gray-100 flex items-center mb-2">
                                <Moon className="w-4 h-4 mr-3 text-gray-500 dark:text-gray-400" />
                                Modo de Tema
                            </span>
                            <div className="flex space-x-2 mt-2 ml-7">
                                {[
                                    { id: 'system', icon: Monitor, label: 'Sistema', active: isSystemSync },
                                    { id: 'light', icon: Sun, label: 'Claro', active: !isSystemSync && !isDarkMode },
                                    { id: 'dark', icon: Moon, label: 'Oscuro', active: !isSystemSync && isDarkMode },
                                ].map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => {
                                            setIsSystemSync(option.id === 'system');
                                            if (option.id !== 'system') setIsDarkMode(option.id === 'dark');
                                        }}
                                        className={`flex items-center justify-center px-4 py-2 text-sm rounded-full transition-all duration-200 ${option.active
                                            ? 'text-white shadow-md'
                                            : 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                                            }`}
                                        style={option.active ? { backgroundColor: accentColor } : {}}
                                    >
                                        <option.icon className="w-4 h-4 mr-2" />
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <hr className="border-gray-100 dark:border-gray-800 mx-0" />

                        {/* 2. Colores de Acento y Selector */}
                        <div className="py-3">
                            <span className="texto-color text-base font-medium text-gray-900 dark:text-gray-100 flex items-center mb-4">
                                <Droplets className="w-4 h-4 mr-3 text-gray-500 dark:text-gray-400" />
                                Color de Acento
                            </span>

                            <div className="grid grid-cols-2 gap-4">
                                {/* Selector de Tarjetas Prediseñadas */}
                                {['default', 'warm', 'cool', 'mono'].map((theme) => (
                                    <ThemeCard
                                        key={theme}
                                        theme={theme}
                                        isSelected={selectedTheme === theme}
                                        onSelect={handleThemeSelection}
                                        accentColor={accentColor}
                                    />
                                ))}
                            </div>

                            {/* Selector de Color Personalizado */}
                            <div className="mt-4 flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                                <span className="texto-color text-sm font-medium text-gray-800 dark:text-gray-200">
                                    Color Personalizado
                                </span>
                                <div className="relative w-10 h-7 rounded-md shadow-inner overflow-hidden border border-gray-300 dark:border-gray-600">
                                    <div className="w-full h-full" style={{ backgroundColor: accentColor }}></div>
                                    <input
                                        type="color"
                                        id="accent-color-picker"
                                        value={accentColor}
                                        onChange={handleAccentColorChange}
                                        className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* --- COLUMNA 2: Diseño, Densidad y Accesibilidad --- */}
                    <div className="space-y-8">

                        {/* Tarjeta de Layout y Densidad */}
                        <div className="bg-card-light dark:bg-card-dark rounded-xl card-shadow p-6 space-y-2">
                            <h2 className="texto-color text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center">
                                <LayoutList className="w-5 h-5 mr-3 text-accent-color" /> Diseño y Densidad
                            </h2>

                            {/* 3. Disposición de la Barra de Navegación */}
                            <div className="py-3 flex items-start justify-between">
                                <span className="flex flex-col max-w-[70%]">
                                    <span className="texto-color text-base font-medium text-gray-900 dark:text-gray-100 flex items-center mb-1">
                                        <Menu className="w-4 h-4 mr-3 text-gray-500 dark:text-gray-400" />
                                        Barra de Navegación Principal
                                    </span>
                                    <p className="texto-color text-xs text-gray-500 dark:text-gray-400 ml-7">Posición del menú principal de la aplicación.</p>
                                </span>
                                <select
                                    value={navBarPosition}
                                    onChange={(e) => setNavBarPosition(e.target.value)}
                                    className="p-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-50 text-sm shadow-sm focus:ring-accent-color"
                                    style={{ borderColor: accentColor, outlineColor: accentColor }}
                                >
                                    <option value="left">Lateral (Estándar)</option>
                                    <option value="top">Superior (Clásico)</option>
                                </select>
                            </div>
                            <hr className="border-gray-100 dark:border-gray-800 mx-0" />

                            {/* 4. Modo Compacto (Densidad de Datos) */}
                            <ToggleSwitch
                                id="toggle-compact-mode"
                                label="Modo Compacto"
                                checked={showCompactMode}
                                onChange={(e) => setShowCompactMode(e.target.checked)}
                                icon={Tag}
                                description="Reduce el espaciado y el tamaño de la fuente para mostrar más datos en pantalla."
                            />
                            <hr className="border-gray-100 dark:border-gray-800 mx-0" />

                            {/* 5. Fondo de Pantalla/Tapiz */}
                            <div className="py-3 flex items-center justify-between">
                                <span className="flex flex-col max-w-[70%]">
                                    <span className="texto-color text-base font-medium text-gray-900 dark:text-gray-100 flex items-center mb-1">
                                        <ImageIcon className="w-4 h-4 mr-3 text-gray-500 dark:text-gray-400" />
                                        Fondo de Dashboard
                                    </span>
                                    <p className="texto-color text-xs text-gray-500 dark:text-gray-400 ml-7">Imagen de fondo personalizada para el área de trabajo.</p>
                                </span>
                                <button
                                    onClick={handleUploadWallpaper}
                                    className="px-4 py-1.5 text-white font-semibold text-sm rounded-full transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.98]"
                                    style={{ backgroundColor: accentColor }}
                                >
                                    Seleccionar
                                </button>
                            </div>
                        </div>


                        {/* Tarjeta de Accesibilidad */}
                        <div className="bg-card-light dark:bg-card-dark rounded-xl card-shadow p-6 space-y-2">
                            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center">
                                <Eye className="w-5 h-5 mr-3 text-accent-color" /> Accesibilidad
                            </h2>

                            {/* 6. Alto Contraste */}
                            <ToggleSwitch
                                id="toggle-high-contrast"
                                label="Modo de Alto Contraste"
                                checked={isHighContrast}
                                onChange={(e) => setIsHighContrast(e.target.checked)}
                                icon={Eye}
                                description="Maximiza la diferencia de color entre el texto y el fondo para mejor legibilidad."
                            />
                            <hr className="border-gray-100 dark:border-gray-800 mx-0" />

                            {/* 7. Retroalimentación Haptica (Deshabilitada por defecto en escritorio) */}
                            <ToggleSwitch
                                id="toggle-haptic-feedback"
                                label="Retroalimentación Táctil"
                                checked={false} // Deshabilitada para escritorio
                                onChange={() => { }}
                                disabled={true}
                                icon={Zap}
                                description="Opción no disponible en entornos de escritorio."
                            />

                        </div>

                    </div> {/* Fin Columna 2 */}
                </div> {/* Fin bloque-contenido-opciones  */}
            </div>
        </MenuApp>
    );
};

export default Apariencia;
