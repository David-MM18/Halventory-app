import './css/styleEliminarProveedor.css';
import React, { useState, useEffect, useCallback } from "react";
import { ArchiveBoxXMarkIcon, ArrowPathRoundedSquareIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

// =================================================================
// 🟢 Constantes de API
// =================================================================
const API_PROVEEDORES_LIST_URL = 'http://127.0.0.1:8000/api/readList/suppliers/list/'; 
const API_PROVEEDORES_DELETE_URL = 'http://127.0.0.1:8000/api/readList/cleanup-proveedor/'; 
// Nueva constante para habilitar/deshabilitar
const API_PROVEEDORES_STATUS_URL = 'http://127.0.0.1:8000/api/readList/suppliers/'; 

// =================================================================
// 🟢 Íconos Auxiliares (mantienen su definición original)
// =================================================================

const TimesIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
);

const CheckmarkIcon = ({ className = "w-4 h-4" }) => (
    <svg
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const NewSupplierPersonIcon = ({ className = "w-6 h-6", color = "text-indigo-600" }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} ${color}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <line x1="17" y1="11" x2="23" y2="11" strokeWidth="2" stroke="currentColor" />
    </svg>
);


// =================================================================
// 🟢 COMPONENTE AUXILIAR 1: CustomCheckbox
// =================================================================

const CustomCheckbox = ({ checked, onChange, id, variant = "red" }) => {
    const boxClasses = `
        w-5 h-5 border-2 rounded flex items-center justify-center 
        transition-all duration-300 ease-in-out flex-shrink-0
        ${checked
            ? (variant === "red" ? 'bg-red-600 border-red-600' : 'bg-green-600 border-green-600')
            : 'bg-white border-gray-400 hover:border-gray-600'
        }
    `;

    return (
        <label
            htmlFor={id}
            className="flex items-center space-x-3 select-none text-gray-700 cursor-pointer"
        >
            <div className={boxClasses}>
                <div className={`
                    transition-opacity duration-300
                    ${checked ? 'opacity-100' : 'opacity-0'}
                `}>
                    <CheckmarkIcon className="w-4 h-4 text-white" />
                </div>
            </div>

            <input
                id={id}
                type="checkbox"
                checked={checked}
                onChange={onChange}
                className="sr-only"
            />
        </label>
    );
};


// =================================================================
// 🟢 COMPONENTE AUXILIAR 2: Table
// =================================================================

const TableEliminar = ({ data, columns }) => {
    if (!data || data.length === 0) {
        return (
            <div className="p-8 text-center bg-gray-50 border rounded-xl shadow-inner mt-4">
                <p className="text-gray-500 text-lg font-medium">No hay proveedores en esta sección.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto border rounded-xl shadow-md">
            <div className="max-h-[50vh] overflow-y-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-100 sticky top-0 shadow-sm z-10">
                        <tr>
                            {columns.map((column, index) => (
                                <th
                                    key={index}
                                    className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider"
                                >
                                    {column.headerRender ? column.headerRender() : column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {data.map((row, rowIndex) => (
                            <tr key={row.id || rowIndex} className="hover:bg-gray-50 transition-colors duration-150">
                                {columns.map((column, colIndex) => (
                                    <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                                        {column.render
                                            ? column.render(row)
                                            : (row[column.field] || '')
                                        }
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


// =================================================================
// 🟢 COMPONENTE MODAL: VentanaEliminarProveedor (Con lógica de API)
// =================================================================

const VentanaEliminarProveedor = ({ isOpen, results, closeModal, fetchProviders, isInitialLoading }) => {
    const [selectedRows, setSelectedRows] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(false);
    const [apiMessage, setApiMessage] = useState({ type: '', text: '' });
    // Nuevo estado para alternar entre ver Activos e Inactivos
    const [viewMode, setViewMode] = useState('activos'); 

    // Restablecer estados al abrir/cerrar o cambiar de pestaña
    useEffect(() => {
        if (isOpen) {
            setSelectedRows([]);
            setApiMessage({ type: '', text: '' });
        }
    }, [isOpen, viewMode]);
    
    // Filtramos por estado (state) antes de normalizar
    const filteredByState = Array.isArray(results) ? results.filter(p => 
        viewMode === 'activos' ? p.state === true : p.state === false
    ) : [];

    const normalizedResults = filteredByState.map(p => ({
        id: p.id,
        nombre: p.supplier,
        Telefono: p.phone_number,
        Email: p.email,
        state: p.state
    }));

    const filteredResults = normalizedResults.filter(proveedor => {
        const term = searchTerm.toLowerCase();
        return (
            proveedor.nombre.toLowerCase().includes(term) ||
            String(proveedor.id).includes(term) ||
            proveedor.Email.toLowerCase().includes(term) ||
            proveedor.Telefono.includes(term)
        );
    });

    const allIds = filteredResults.map(row => row.id);
    const isAllSelected = allIds.length > 0 && allIds.every(id => selectedRows.includes(id));

    const handleToggleSelection = (id) => {
        setSelectedRows(prev =>
            prev.includes(id)
                ? prev.filter(rowId => rowId !== id)
                : [...prev, id]
        );
    };

    const handleSelectAll = (checked) => {
        setSelectedRows(checked ? allIds : []);
        setApiMessage({ type: '', text: '' });
    };

    // 🛑 FUNCIÓN PARA HABILITAR / DESHABILITAR (PATCH)
    const handleToggleStatus = async () => {
        if (selectedRows.length === 0 || loading) return;

        const isActivating = viewMode === 'inactivos';
        const actionText = isActivating ? 'activar' : 'desactivar';

        if (!window.confirm(`¿Deseas ${actionText} ${selectedRows.length} proveedor(es)?`)) return;

        setLoading(true);
        setApiMessage({ type: 'info', text: 'Actualizando estados...' });

        try {
            const promises = selectedRows.map(id => 
                fetch(`${API_PROVEEDORES_STATUS_URL}${id}/disable/`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ state: isActivating })
                })
            );

            const results = await Promise.all(promises);
            const success = results.every(res => res.ok);

            if (success) {
                setApiMessage({ type: 'success', text: `Éxito al actualizar proveedores.` });
                fetchProviders();
            } else {
                setApiMessage({ type: 'error', text: 'Algunas actualizaciones fallaron.' });
            }
        } catch (error) {
            setApiMessage({ type: 'error', text: 'Error de conexión.' });
        } finally {
            setLoading(false);
            setSelectedRows([]);
        }
    };

    // 🛑 FUNCIÓN CRUCIAL: Llamada DELETE al backend (Original)
    const handleDelete = async () => {
        if (selectedRows.length === 0 || loading) return;

        if (!window.confirm(`¿Estás seguro de que deseas eliminar DEFINITIVAMENTE ${selectedRows.length} proveedor(es)? Esta acción es irreversible.`)) {
            return;
        }

        setLoading(true);
        setApiMessage({ type: 'info', text: 'Eliminando de la base de datos...' });
        
        const deletionPromises = selectedRows.map(id => {
            return fetch(API_PROVEEDORES_DELETE_URL, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ identifier: id }), 
            })
            .then(response => response.json().then(data => ({ id, ok: response.ok })))
            .catch(() => ({ id, ok: false }));
        });

        const results = await Promise.all(deletionPromises);
        setLoading(false);
        
        const failedCount = results.filter(r => !r.ok).length;
        if (failedCount === 0) {
            setApiMessage({ type: 'success', text: `Eliminados correctamente.` });
            setSelectedRows([]);
            fetchProviders();
        } else {
            setApiMessage({ type: 'error', text: `Fallaron ${failedCount} eliminaciones.` });
        }
    };

    const modalClasses = `fixed inset-0 z-50 transition-all duration-300 flex items-center justify-center 
        ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`;

    const columns = [
        {
            field: 'selecc',
            headerRender: () => (
                <CustomCheckbox
                    id="select-all-prov"
                    checked={isAllSelected}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    variant={viewMode === 'activos' ? "red" : "green"}
                />
            ),
            render: (row) => (
                <CustomCheckbox
                    id={`prov-select-${row.id}`}
                    checked={selectedRows.includes(row.id)}
                    onChange={() => handleToggleSelection(row.id)}
                    variant={viewMode === 'activos' ? "red" : "green"}
                />
            )
        },
        {
            field: 'id',
            header: 'ID',
            render: (row) => <span className="font-mono text-gray-600">{row.id}</span>
        },
        {
            field: 'nombre',
            header: 'Nombre del Proveedor',
            render: (row) => <span className="font-semibold text-gray-900">{row.nombre}</span>
        },
        {
            field: 'Email',
            header: 'Email',
            render: (row) => <span className="text-gray-600">{row.Email}</span>
        }
    ];

    return (
        <div className={modalClasses} aria-modal="true" role="dialog">
            <div className="absolute inset-0 bg-gray-900 bg-opacity-70" onClick={!loading && !isInitialLoading ? closeModal : null}></div>

            <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] mx-4 relative p-6 flex flex-col transform transition-all">
                
                {/* Encabezado con Tabs */}
                <div className="flex justify-between items-start border-b pb-3 mb-4">
                    <div className="flex flex-col">
                        <h2 className="text-2xl font-bold text-gray-800 flex items-center mb-2">
                            <NewSupplierPersonIcon className="w-7 h-7 mr-2 text-red-600" />
                            Gestión de Proveedores
                        </h2>
                        <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg w-fit">
                            <button 
                                onClick={() => setViewMode('activos')}
                                className={`px-4 py-1.5 rounded-md text-sm font-bold transition ${viewMode === 'activos' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                Activos
                            </button>
                            <button 
                                onClick={() => setViewMode('inactivos')}
                                className={`px-4 py-1.5 rounded-md text-sm font-bold transition ${viewMode === 'inactivos' ? 'bg-white text-green-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                Archivados / Inactivos
                            </button>
                        </div>
                    </div>
                    <button
                        onClick={closeModal}
                        disabled={loading || isInitialLoading}
                        className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition"
                    >
                        <TimesIcon className="w-5 h-5" />
                    </button>
                </div>

                <div className="mb-4 flex flex-col md:flex-row gap-4">
                    <input
                        type="text"
                        placeholder="Buscar..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-grow p-3 border border-gray-300 rounded-xl shadow-sm focus:ring-red-500 transition"
                        disabled={isInitialLoading}
                    />
                    
                    {apiMessage.text && (
                        <div className={`p-3 rounded-xl text-sm font-medium flex items-center ${apiMessage.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                            {apiMessage.text}
                        </div>
                    )}
                </div>

                <div className="mb-4 flex-grow overflow-hidden">
                    {isInitialLoading ? (
                        <div className="p-10 text-center text-red-500 font-semibold animate-pulse">Cargando proveedores...</div>
                    ) : (
                        <TableEliminar data={filteredResults} columns={columns} />
                    )}
                </div>

                {/* Pie con Acciones Dobles */}
                <div className="flex justify-between items-center pt-4 border-t">
                    <div className="flex space-x-3">
                        {/* Botón Habilitar/Deshabilitar */}
                        <button
                            onClick={handleToggleStatus}
                            disabled={selectedRows.length === 0 || loading}
                            className={`flex items-center px-6 py-2.5 rounded-xl font-bold text-white transition shadow-md disabled:opacity-50
                                ${viewMode === 'activos' ? 'bg-orange-500 hover:bg-orange-600' : 'bg-green-600 hover:bg-green-700'}`}
                        >
                            {viewMode === 'activos' ? <ArrowPathRoundedSquareIcon className="w-5 h-5 mr-2" /> : <CheckCircleIcon className="w-5 h-5 mr-2" />}
                            {viewMode === 'activos' ? 'Desactivar Selección' : 'Reactivar Selección'}
                        </button>
                    </div>

                    <button
                        onClick={handleDelete}
                        disabled={selectedRows.length === 0 || loading}
                        className="flex items-center px-6 py-2.5 bg-red-600 text-white font-bold rounded-xl shadow-md hover:bg-red-700 transition disabled:bg-gray-400"
                    >
                        <ArchiveBoxXMarkIcon className="w-5 h-5 mr-2" />
                        Eliminar Definitivamente ({selectedRows.length})
                    </button>
                </div>
            </div>
        </div>
    );
};

// =================================================================
// 🟢 COMPONENTE PRINCIPAL
// =================================================================

export const EliminarProveedor = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [proveedores, setProveedores] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProviders = useCallback(async () => {
        setLoading(true);
        try {
            const response = await fetch(API_PROVEEDORES_LIST_URL); 
            if (response.ok) {
                const data = await response.json();
                setProveedores(data);
            }
        } catch (e) {
            console.error(e);
            setProveedores([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProviders();
    }, [fetchProviders]);

    return (
        <div className="flex flex-col justify-center items-center p-7 ">
            <div className=" p-5 rounded-2xl max-w-lg w-full text-center">
                <button
                    onClick={() => setIsModalOpen(true)}
                    disabled={loading}
                    className="flex items-center justify-center p-3 bg-purple-600 text-white font-semibold rounded-xl 
                                shadow-lg hover:bg-purple-700 transition w-full disabled:bg-purple-400"
                >
                    {loading ? (
                        <>Cargando...</>
                    ) : (
                        <>
                            <ArchiveBoxXMarkIcon className="w-6 h-6 mr-3" />
                            Gestionar Proveedores (Eliminar/Estado)
                        </>
                    )}
                </button>
            </div>

            <VentanaEliminarProveedor
                isOpen={isModalOpen}
                results={proveedores} 
                closeModal={() => setIsModalOpen(false)}
                fetchProviders={fetchProviders} 
                isInitialLoading={loading}
            />
        </div>
    );
};

export default EliminarProveedor;