import React, { useEffect } from 'react';
import './css/Table.css';

/**
 * Componente de Tabla mejorado para soportar botones dinámicos.
 * Ahora puedes pasar en el objeto column: 
 * - isButton: true
 * - buttonText: "Texto del botón" o una función (row) => string
 * - buttonAction: (row) => función a ejecutar
 */
const Table = ({ data, columns }) => {
    
    const HEADER_BG_COLOR = 'rgb(126, 34, 206)';
    
    useEffect(() => {
        const style = document.createElement('style');
        const BORDER_RADIUS = '0.75rem'; 
        const PURPLE_THUMB = '#7851D6'; 
        
        style.textContent = `
            .table-scroll-container { border-radius: ${BORDER_RADIUS} !important; }
            .table-scroll-container::-webkit-scrollbar { width: 8px; height: 8px; }
            .table-scroll-container::-webkit-scrollbar-track { background: transparent; border-bottom-right-radius: ${BORDER_RADIUS}; }
            .table-scroll-container::-webkit-scrollbar-thumb { background: ${PURPLE_THUMB}; border-radius: 9999px; }
            .table-scroll-container::-webkit-scrollbar-thumb:hover { background: #6B47C3; }
            .table-scroll-container::-webkit-scrollbar-corner { background: transparent; }
            .table-scroll-container table { border-top-left-radius: ${BORDER_RADIUS}; border-top-right-radius: ${BORDER_RADIUS}; overflow: hidden; }
            
            .table-center-content {
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100%;
                width: 100%;
            }

            /* Estilo del botón dinámico interno */
            .table-btn {
                background-color: #9333ea;
                color: white;
                padding: 6px 12px;
                border-radius: 8px;
                font-weight: 600;
                font-size: 0.75rem;
                transition: all 0.2s;
                border: none;
                cursor: pointer;
            }
            .table-btn:hover {
                background-color: #7e22ce;
                transform: scale(1.05);
            }
            .table-btn:active {
                transform: scale(0.95);
            }
        `;
        document.head.appendChild(style);
        return () => { document.head.removeChild(style); };
    }, []);

    if (!data || data.length === 0) {
        return (
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-gray-600 text-center shadow-inner">
                No hay datos disponibles.
            </div>
        );
    }

    const totalWidth = columns.reduce((acc, col) => acc + (parseInt(col.width) || 150), 0) + 'px';

    const getCellStyle = (column) => {
        const width = column.width || '150px'; 
        return { minWidth: width, width: width };
    };
    
    return (
        <div className={`table-scroll-container w-full max-w-7xl mx-auto shadow-2xl rounded-xl bg-white border border-gray-200 relative overflow-x-auto max-h-[60vh] overflow-y-auto`}>
            <table className="w-full text-sm text-center text-gray-500" style={{ minWidth: totalWidth, borderCollapse: 'separate', borderSpacing: 0, tableLayout: 'fixed' }}>
                <thead className="text-xs text-white uppercase bg-purple-600 border-b border-purple-200">
                    <tr>
                        {columns.map((column, index) => (
                            <th key={index} scope="col" className="py-3 font-semibold border-r border-purple-400 last:border-r-0 px-3 text-center"
                                style={{ ...getCellStyle(column), position: 'sticky', top: 0, backgroundColor: HEADER_BG_COLOR, zIndex: 3, color: 'white' }}>
                                {column.header}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {data.map((row, rowIndex) => (
                        <tr key={rowIndex} className="bg-white border-b hover:bg-purple-50 transition duration-150">
                            {columns.map((column, colIndex) => (
                                <td key={colIndex} className="py-3 text-gray-800 border-r border-gray-200 last:border-r-0 px-3" style={getCellStyle(column)}>
                                    <div className="table-center-content">
                                        {/* LÓGICA DE RENDERIZADO */}
                                        {column.isButton ? (
                                            <button 
                                                className="table-btn"
                                                onClick={() => column.buttonAction(row)}
                                            >
                                                {typeof column.buttonText === 'function' 
                                                    ? column.buttonText(row) 
                                                    : column.buttonText || 'Click'}
                                            </button>
                                        ) : column.render ? (
                                            column.render(row)
                                        ) : (
                                            row[column.field] !== undefined ? row[column.field] : 'N/A'
                                        )}
                                    </div>
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;