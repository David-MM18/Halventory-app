import React, { useState, useMemo, useEffect, useCallback} from "react";
import './css/styleVisualProveedor.css';
// Importamos las tres funciones necesarias de tu API
import { fetchProveedores, updateProveedor, uploadPriceList } from '../../../services/ApiProveedores.js'; 

// =================================================================
// 🛑 ICONOS SVG
// =================================================================
const TimesIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
);

const EditIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-7-5L19 3m-2 2l-2 2m-1 7H9v-2m5 0h-2"></path>
    </svg>
);

const StoreIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
    </svg>
);

// =================================================================
// 🔵 COMPONENTE AUXILIAR: Tabla de Selección
// =================================================================
const Table = ({ data, onRowClick }) => {
    if (!data || data.length === 0) {
        return <div className="text-center py-10 text-gray-500">No hay proveedores disponibles.</div>;
    }
    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-purple-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-bold text-purple-700 uppercase">ID</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-purple-700 uppercase">Nombre</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-purple-700 uppercase">Email</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                    {data.map((row) => (
                        <tr key={row.id} onClick={() => onRowClick(row)} className="hover:bg-purple-50 cursor-pointer transition">
                            <td className="px-6 py-4 text-sm text-black font-medium">{row.id}</td>
                            <td className="px-6 py-4 text-sm text-black">{row.nombre}</td>
                            <td className="px-6 py-4 text-sm text-black">{row.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

// =================================================================
// 🔵 MODAL PASO 1: Selección de Proveedor
// =================================================================
const SelectionModal = ({ isOpen, closeModal, onSelectSupplier, allSuppliers, isLoading }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredData = useMemo(() => {
        if (!searchTerm) return allSuppliers;
        const term = searchTerm.toLowerCase();
        return allSuppliers.filter(s => 
            s.nombre.toLowerCase().includes(term) || String(s.id).includes(term)
        );
    }, [searchTerm, allSuppliers]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-card w-full max-w-4xl max-h-[90vh] mx-4 p-6 flex flex-col relative">
                <button onClick={closeModal} className="absolute top-4 right-4 text-gray-400 hover:text-red-500"><TimesIcon /></button>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center" style={{ borderLeft: '4px solid #9333ea', paddingLeft: '12px' }}>
                    <StoreIcon className="w-6 h-6 mr-2 text-purple-600" /> Paso 1: Seleccionar Proveedor
                </h2>
                <input
                    type="text"
                    placeholder="Buscar proveedor por nombre o ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="form-input mb-4"
                />
                <div className="overflow-y-auto flex-grow">
                    {isLoading ? <p className="text-center py-4">Cargando proveedores...</p> : <Table data={filteredData} onRowClick={onSelectSupplier} />}
                </div>
            </div>
        </div>
    );
};

// =================================================================
// 🔵 MODAL PASO 2: Formulario de Edición
// =================================================================
const UpdateFormModal = ({ isOpen, closeModal, initialData }) => {
    const [formData, setFormData] = useState({
        nombre: initialData?.nombre || '',
        telefono: initialData?.telefono || '',
        email: initialData?.email || '',
        descripcion: initialData?.descripcion || '',
        nuevaListaPrecio: null,
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState({ message: null, isError: false });

    const isNewFileSelected = formData.nuevaListaPrecio !== null;
    const fileNameDisplay = isNewFileSelected ? formData.nuevaListaPrecio.name : "No se ha seleccionado archivo nuevo";

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        if (type === 'file') {
            setFormData(prev => ({ ...prev, nuevaListaPrecio: files[0] }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ message: "Guardando cambios básicos...", isError: false });

        try {
            // 1. Actualizar metadatos del proveedor
            await updateProveedor(initialData.id, formData);

            // 2. Si hay archivo, enviarlo al endpoint de procesamiento masivo
            if (formData.nuevaListaPrecio) {
                setStatus({ message: "Procesando lista de precios (esto puede tardar unos segundos)...", isError: false });
                await uploadPriceList(initialData.id, formData.nuevaListaPrecio);
            }

            setStatus({ message: "✅ Proveedor y precios actualizados con éxito", isError: false });
            
            // Recargar la lista principal tras un breve delay
            setTimeout(() => {
                closeModal();
                window.location.reload(); 
            }, 1500);

        } catch (error) {
            setStatus({ message: `❌ Error: ${error.message}`, isError: true });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-card w-full max-w-2xl max-h-[90vh] p-6 relative overflow-y-auto">
                <button onClick={closeModal} className="absolute top-4 right-4 text-gray-400 hover:text-red-500"><TimesIcon /></button>
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center" style={{ borderLeft: '4px solid #9333ea', paddingLeft: '12px' }}>
                    <EditIcon className="w-6 h-6 mr-2 text-purple-600" /> Paso 2: Editar Proveedor
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {status.message && (
                        <div className={`p-3 rounded-lg border ${status.isError ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'}`}>
                            {status.message}
                        </div>
                    )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="form-label">Nombre del Proveedor *</label>
                            <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} className="form-input" required />
                        </div>
                        <div>
                            <label className="form-label">Teléfono de Contacto *</label>
                            <input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} className="form-input" required />
                        </div>
                    </div>

                    <div>
                        <label className="form-label">Correo Electrónico *</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" required />
                    </div>

                    <div>
                        <label className="form-label font-semibold text-purple-700">Actualizar Lista de Precios (.csv, .xlsx)</label>
                        <div className={`file-upload-wrapper ${isNewFileSelected ? 'border-purple-500 bg-purple-50' : ''}`}>
                            <input type="file" id="file-update" className="input-file-hidden" onChange={handleChange} accept=".xlsx,.xls,.csv" />
                            <label htmlFor="file-update" className="file-upload-label">
                                <span style={{fontSize: '28px'}}>{isNewFileSelected ? '✅' : '📁'}</span>
                                <span className="text-xs text-gray-500 mt-1">Click para cambiar el archivo de productos</span>
                                <span className="file-name-display text-purple-800 font-medium mt-1">{fileNameDisplay}</span>
                            </label>
                        </div>
                    </div>

                    <div>
                        <label className="form-label">Notas Adicionales / Descripción</label>
                        <textarea name="descripcion" rows="3" value={formData.descripcion} onChange={handleChange} className="form-input" />
                    </div>

                    <button 
                        type="submit" 
                        disabled={isSubmitting} 
                        className="w-full bg-purple-600 text-white py-3 rounded-xl font-bold hover:bg-purple-700 transition disabled:bg-purple-300 shadow-md"
                    >
                        {isSubmitting ? 'Procesando...' : 'Guardar Cambios'}
                    </button>
                </form>
            </div>
        </div>
    );
};

// =================================================================
// 🟢 COMPONENTE PRINCIPAL
// =================================================================
const ActualizarProveedor = () => {
    const [isSelectionModalOpen, setIsSelectionModalOpen] = useState(false);
    const [selectedSupplier, setSelectedSupplier] = useState(null);
    const [suppliers, setSuppliers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const loadSuppliers = useCallback(async () => {
        setIsLoading(true);
        try {
            const data = await fetchProveedores();
            setSuppliers(data);
        } catch (error) {
            console.error("Error al cargar proveedores:", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadSuppliers();
    }, [loadSuppliers]);

    return (
        <div className="p-8 flex flex-col items-center">
            <button
                onClick={() => setIsSelectionModalOpen(true)}
                className="flex items-center justify-center p-4 bg-purple-600 text-white font-bold rounded-xl shadow-xl hover:bg-purple-700 transition transform hover:scale-105 min-w-[280px]"
            >
                <EditIcon className="w-6 h-6 mr-3" />
                Actualizar Datos de Proveedor
            </button>

            <SelectionModal
                isOpen={isSelectionModalOpen}
                closeModal={() => setIsSelectionModalOpen(false)}
                onSelectSupplier={(s) => { 
                    setSelectedSupplier(s); 
                    setIsSelectionModalOpen(false); 
                }}
                allSuppliers={suppliers}
                isLoading={isLoading}
            />
            
            {selectedSupplier && (
                <UpdateFormModal
                    isOpen={true}
                    closeModal={() => setSelectedSupplier(null)}
                    initialData={selectedSupplier}
                />
            )}
        </div>
    );
}

export default ActualizarProveedor;