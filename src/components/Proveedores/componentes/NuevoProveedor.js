import React, { useState, useCallback } from "react";
import axios from 'axios';
import './css/styleVisualProveedor.css';

// --- CONFIGURACIÓN DE APIS ---
const API_BASE_URL = "http://127.0.0.1:8000/api/readList/suppliers/";

// --- ICONOS ---
const TimesIcon = () => <span className="icon">✕</span>;
const LoadingIcon = () => <div className="spin">⌛</div>;

// --- MODAL DE INTERVENCIÓN (MAPEO) ---
const MappingInterventionModal = ({ mappingState, closeModal, onMappingConfirmed }) => {
    const { isOpen, proveedor_id, csv_headers, missing_system_cols } = mappingState;
    const [userMappings, setUserMappings] = useState({});
    const [isConfirming, setIsConfirming] = useState(false);

    if (!isOpen) return null;

    const handleConfirm = async () => {
        setIsConfirming(true);
        try {
            // URL para confirmar mapeo dentro del contexto del proveedor
            const confirmUrl = `${API_BASE_URL}${proveedor_id}/upload-prices/confirm_mapping/`;
            
            for (const [systemName, uploadedName] of Object.entries(userMappings)) {
                await axios.post(confirmUrl, {
                    supplier_id: proveedor_id,
                    uploaded_name: uploadedName.toLowerCase().replace(/[^a-z0-9_]/g, ''),
                    standard_name: systemName
                });
            }
            onMappingConfirmed();
        } catch (err) {
            console.error("Error en mapeo:", err);
        } finally {
            setIsConfirming(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-card" style={{ borderColor: 'red', borderWidth: '2px' }}>
                <header className="modal-header">
                    <h2 style={{ color: 'red' }}>Mapeo Requerido</h2>
                    <button onClick={closeModal} className="close-btn"><TimesIcon /></button>
                </header>
                <div className="form-grid">
                    {missing_system_cols.map(col => (
                        <div key={col}>
                            <label className="form-label">Columna para: {col.toUpperCase()}</label>
                            <select
                                className="form-input"
                                onChange={(e) => setUserMappings(p => ({ ...p, [col]: e.target.value }))}
                            >
                                <option value="">Seleccionar...</option>
                                {csv_headers.map(h => <option key={h} value={h}>{h}</option>)}
                            </select>
                        </div>
                    ))}
                </div>
                <button onClick={handleConfirm} className="btn-nuevo" style={{ backgroundColor: 'red', marginTop: '20px' }}>
                    {isConfirming ? <LoadingIcon /> : "Confirmar y Reintentar"}
                </button>
            </div>
        </div>
    );
};

// --- FORMULARIO ---
const FormularioAgregarProveedor = ({ closeModal }) => {
    const [formData, setFormData] = useState({ rif: '', nombre: '', telefono: '', email: '', descripcion: '' });
    const [file, setFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState({ message: null, isError: false });
    const [mappingState, setMappingState] = useState({ isOpen: false });

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        if (type === 'file') setFile(files[0]);
        else setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e, isRetry = false) => {
        if (e) e.preventDefault();
        setIsLoading(true);

        try {
            let supplierId = mappingState.proveedor_id;

            // Si no es un reintento, primero creamos/obtenemos el proveedor
            if (!isRetry) {
                const resProv = await axios.post(API_BASE_URL, {
                    id: formData.rif,
                    supplier: formData.nombre,
                    phone_number: formData.telefono,
                    email: formData.email,
                    address: formData.descripcion
                });
                supplierId = resProv.data.id;
            }

            // Subida del archivo a la ruta con el ID dinámico
            if (file) {
                const data = new FormData();
                data.append('file', file);
                
                const uploadUrl = `${API_BASE_URL}${supplierId}/upload-prices/`;
                await axios.post(uploadUrl, data);
            }

            setStatus({ message: "¡Éxito!", isError: false });
            setTimeout(() => closeModal(), 1500);

        } catch (error) {
            if (error.response?.status === 206) {
                setMappingState({ isOpen: true, ...error.response.data });
            } else {
                setStatus({ message: "Error en el proceso", isError: true });
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit} className="form-grid">
                {status.message && (
                    <div className={`status-msg ${status.isError ? 'status-error' : 'status-success'}`}>
                        {status.message}
                    </div>
                )}

                <div>
                    <label className="form-label">RIF / ID Fiscal *</label>
                    <input className="form-input" name="rif" value={formData.rif} onChange={handleChange} required />
                </div>

                <div>
                    <label className="form-label">Nombre del Proveedor *</label>
                    <input className="form-input" name="nombre" value={formData.nombre} onChange={handleChange} required />
                </div>

                <div className="form-grid-2">
                    <div>
                        <label className="form-label">Teléfono *</label>
                        <input className="form-input" name="telefono" type="tel" onChange={handleChange} required />
                    </div>
                    <div>
                        <label className="form-label">Email *</label>
                        <input className="form-input" name="email" type="email" onChange={handleChange} required />
                    </div>
                </div>

                <div>
                    <label className="form-label">Lista de Precios (Excel/CSV) *</label>
                    <div className="file-upload-wrapper">
                        <input
                            type="file"
                            name="listaPrecio"
                            id="listaPrecio"
                            className="input-file-hidden"
                            onChange={handleChange}
                            accept=".xlsx,.csv"
                            required
                            disabled={isLoading || mappingState.isOpen}
                        />
                        <label htmlFor="listaPrecio" className="file-upload-label">
                            <span style={{ fontSize: '24px' }}>📂</span>
                            <span>
                                {file ? file.name : "Haz clic para subir o arrastra el archivo"}
                            </span>
                        </label>
                    </div>
                </div>

                <button type="submit" className="btn-nuevo" disabled={isLoading}>
                    {isLoading ? <LoadingIcon /> : "Registrar Proveedor"}
                </button>
            </form>

            <MappingInterventionModal
                mappingState={mappingState}
                closeModal={() => setMappingState({ isOpen: false })}
                onMappingConfirmed={() => handleSubmit(null, true)}
            />
        </>
    );
};

// --- COMPONENTE EXPORTADO ---
export const AgregarProveedor = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="ap-container">
            <button className="btn-nuevo" onClick={() => setIsModalOpen(true)}>
                + Nuevo Proveedor
            </button>

            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-card">
                        <header className="modal-header">
                            <h2>Registro de Proveedor</h2>
                            <button onClick={() => setIsModalOpen(false)} className="close-btn"><TimesIcon /></button>
                        </header>
                        <FormularioAgregarProveedor closeModal={() => setIsModalOpen(false)} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default AgregarProveedor;