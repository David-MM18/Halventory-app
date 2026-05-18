import React, { useState } from "react";
import MenuApp from "../../Menu/Menu";
import './css/style_DB_view.css';
import { FaFileImport } from 'react-icons/fa';

export const ViewDB = () => {
    const [fileName, setFileName] = useState("Seleccionar archivo...");

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFileName(file.name);
        } else {
            setFileName("Seleccionar archivo...");
        }
    };

    return (
            <MenuApp>

                <div className="container-View_DB">
                    <div className="visual_import_DB">
                        <h3 className="h3-style-1">Importar base de datos:</h3>
                        <div className="import_container">
                            <input
                                type="file"
                                id="file-upload"
                                accept=".xlsx,.csv,.json"
                                onChange={handleFileChange}
                            />

                            {/* 2. Etiqueta personalizada con estilo de botón */}
                            <label htmlFor="file-upload" className="liquid-glass-button">
                                <FaFileImport className="button-icon" />
                                <span>Subir archivo</span>
                            </label>
                            <p className="file-name-display">{fileName}</p>
                        </div>
                        <p className="p-style-1">
                            Selecciona un archivo de base de datos para importar tus registros. Asegúrase de que el formato sea compatible.
                        </p>
                    </div>

                    <div className="visual_export_DB">
                        <h3 className="h3-style-1">Formatos de exportación:</h3>
                        <div className="format_container">
                            <button>Exportar como Excel</button>
                            <button>Exportar como CSV</button>
                            <button>Exportar como JSON</button>
                            <button>Exportar como PDF</button>
                        </div>
                        <p className="p-style-1">
                            Nota: Esto es para migrar los datos a otro equipo sin perder ningún registro ya guardado, esto incluye la licencia
                            en caso de que aún esté vigente. Si la licencia ya no está vigente, deberá renovarla en el nuevo equipo para
                            continuar utilizando todas las funcionalidades del sistema.
                        </p>
                    </div>
                </div>
            </MenuApp>
    );
}

export default ViewDB;