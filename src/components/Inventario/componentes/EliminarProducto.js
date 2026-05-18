import React, { useState, useEffect } from "react";
import axios from 'axios';
import { Search, Trash2, AlertCircle } from 'lucide-react';

const API_BASE = 'http://127.0.0.1:8000/api/inventario/';

const FormularioEliminar = ({ closeModal, onUpdate }) => {
    const [listaProductos, setListaProductos] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [sugerencias, setSugerencias] = useState([]);
    const [mostrarSugerencias, setMostrarSugerencias] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ message: null, isError: false });

    // Cargar productos al abrir para tener la lista de búsqueda
    useEffect(() => {
        const fetchProds = async () => {
            try {
                const res = await axios.get(`${API_BASE}inventory/`);
                setListaProductos(res.data.results || res.data);
            } catch (err) { console.error("Error cargando productos:", err); }
        };
        fetchProds();
    }, []);

    const handleBusqueda = (e) => {
        const valor = e.target.value;
        setBusqueda(valor);
        
        if (valor.trim().length > 0) {
            const filtrados = listaProductos.filter(p => 
                p.product.toLowerCase().includes(valor.toLowerCase()) || 
                p.id.toString().includes(valor)
            ).slice(0, 5);
            setSugerencias(filtrados);
            setMostrarSugerencias(true);
        } else {
            setSugerencias([]);
            setMostrarSugerencias(false);
        }
    };

    const seleccionarParaEliminar = (prod) => {
        setSelectedProduct(prod);
        setBusqueda(prod.product);
        setMostrarSugerencias(false);
    };

    const handleEliminar = async () => {
        if (!selectedProduct) return;
        
        // Confirmación nativa extra por seguridad
        if (!window.confirm(`¿Estás seguro de eliminar "${selectedProduct.product}"? Esta acción no se puede deshacer.`)) return;

        setLoading(true);
        try {
            await axios.delete(`${API_BASE}inventory/${selectedProduct.id}/`);
            setStatus({ message: "Producto eliminado correctamente", isError: false });
            
            if (onUpdate) onUpdate(); // Refresca la tabla principal
            setTimeout(closeModal, 1500);
        } catch (err) {
            setStatus({ message: "No se pudo eliminar el producto.", isError: true });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* BUSCADOR PREDICTIVO */}
            <div className="relative">
                <label className="block text-[10px] font-black text-gray-400 uppercase ml-1">Buscar Producto a Borrar</label>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-red-400" size={18} />
                    <input 
                        type="text"
                        value={busqueda}
                        onChange={handleBusqueda}
                        placeholder="Nombre o SKU del producto..."
                        className="w-full pl-10 p-3 bg-red-50 border border-red-100 rounded-2xl outline-none focus:ring-2 ring-red-200 transition-all font-medium"
                    />
                </div>

                {mostrarSugerencias && sugerencias.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-hidden">
                        {sugerencias.map(p => (
                            <div 
                                key={p.id}
                                onClick={() => seleccionarParaEliminar(p)}
                                className="p-3 hover:bg-red-50 cursor-pointer flex justify-between items-center border-b border-gray-50 last:border-none"
                            >
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-gray-700">{p.product}</span>
                                    <span className="text-[10px] text-gray-400">SKU: {p.id}</span>
                                </div>
                                <span className="text-xs font-bold text-red-500">Stock: {p.stock}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {status.message && (
                <div className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${status.isError ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                    <AlertCircle size={16} />
                    {status.message}
                </div>
            )}

            {selectedProduct && (
                <div className="p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200 animate-in zoom-in duration-200">
                    <p className="text-xs text-gray-500 uppercase font-black mb-1 text-center">Confirmar selección</p>
                    <h3 className="text-lg font-black text-gray-800 text-center uppercase tracking-tighter">
                        {selectedProduct.product}
                    </h3>
                    <p className="text-center text-xs text-gray-400 mb-4">ID: {selectedProduct.id}</p>
                    
                    <button 
                        onClick={handleEliminar}
                        disabled={loading}
                        className="w-full bg-red-600 hover:bg-red-700 text-white p-4 rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-red-200 transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        <Trash2 size={20} />
                        {loading ? "ELIMINANDO..." : "ELIMINAR AHORA"}
                    </button>
                </div>
            )}
        </div>
    );
};

export const EliminarProducto = ({ onUpdate }) => {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* BOTÓN MORADO PARA MANTENER LA ESTÉTICA DEL PANEL */}
            <button 
                onClick={() => setOpen(true)}
                className="w-full flex items-center justify-center p-4 bg-purple-600 text-white font-black rounded-2xl shadow-xl hover:bg-purple-700 transition-all active:scale-95 uppercase text-xs tracking-tighter"
            >
                <span className="mr-2 text-lg">×</span> Eliminar Producto
            </button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-[32px] w-full max-w-md relative shadow-2xl animate-in fade-in duration-200">
                        <button onClick={() => setOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">✕</button>
                        <div className="flex items-center gap-2 mb-6 text-red-600">
                            <Trash2 size={24} />
                            <h2 className="text-2xl font-black tracking-tighter uppercase">Eliminar Registro</h2>
                        </div>
                        <FormularioEliminar closeModal={() => setOpen(false)} onUpdate={onUpdate} />
                    </div>
                </div>
            )}
        </>
    );
};

export default EliminarProducto;