import React from "react";
import './Toggle.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import { useState, useEffect } from 'react';

const ToggleTema = () => {
    const [theme, setTheme] = useState(
        localStorage.getItem('theme') || 'light'
    );

    useEffect(() => {
        document.body.className = theme;
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    return (
        <div className="grid-container">
            <div className="colum-div">
                <label className="etiqueta">Estilo</label>
                <div className="grid-container">
                    <div className="colum-div">
                        <label className="etiqueta">Tema</label>
                        <div className="theme-toggle-container">
                            <label className="switch">
                                <input
                                    type="checkbox"
                                    checked={theme === 'dark'}
                                    onChange={toggleTheme}
                                    className="input-toggle"
                                />
                                {/* 2. Usa el componente FontAwesomeIcon*/}
                                <span className="slider round">
                                    <FontAwesomeIcon
                                        icon={theme === 'light' ? faSun : faMoon}
                                        className="toggle-icon"
                                    />
                                </span>
                            </label>
                            <p className="modo-text">Modo {theme === 'light' ? 'Claro' : 'Oscuro'}</p>
                        </div>
                    </div>
                    <div className="colum-div">
                        <label className="etiqueta">Fuente</label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ToggleTema;