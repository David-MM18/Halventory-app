import React, { useState, useEffect } from "react";
import axios from 'axios';
import { Search, X, ChevronRight, ChevronLeft, ChevronDown } from 'lucide-react';
import CustomSelect from './other/CustomSelect';

const API_BASE = 'http://127.0.0.1:8000/api/inventario/';

const primaryColor = '#9333ea';
const primaryLight = '#2f2f2f';

const FormularioActualizarMasivo = ({ closeModal, onUpdate }) => {
    const [listaProductos, setListaProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [sugerencias, setSugerencias] = useState([]);
    const [colaProductos, setColaProductos] = useState([]);
    const [indiceActual, setIndiceActual] = useState(0);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ message: null, isError: false });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resProd, resCat] = await Promise.all([
                    axios.get(`${API_BASE}inventory/`),
                    axios.get(`${API_BASE}categories/`)
                ]);
                setListaProductos(resProd.data.results || resProd.data);
                setCategorias(resCat.data.results || resCat.data);
            } catch (err) { console.error(err); }
        };
        fetchData();
    }, []);

    const agregarACola = (prod) => {
        if (!colaProductos.find(p => p.id === prod.id)) {
            setColaProductos([...colaProductos, { ...prod }]);
            setIndiceActual(colaProductos.length);
        }
        setBusqueda('');
        setSugerencias([]);
    };

    const quitarDeCola = (e, id) => {
        e.stopPropagation();
        const nuevaCola = colaProductos.filter(p => p.id !== id);
        setColaProductos(nuevaCola);
        if (indiceActual >= nuevaCola.length) setIndiceActual(Math.max(0, nuevaCola.length - 1));
    };

    const handleInputChange = (field, value) => {
        const nuevaCola = [...colaProductos];
        nuevaCola[indiceActual][field] = value;
        setColaProductos(nuevaCola);
    };

    const handleSubmitActual = async (e) => {
        e.preventDefault();
        setLoading(true);
        const prod = colaProductos[indiceActual];
        try {
            const payload = {
                product: prod.product,
                price: parseFloat(prod.price),
                stock: parseInt(prod.stock),
                id_category: prod.id_category,
                in_stock: prod.in_stock
            };
            await axios.patch(`${API_BASE}inventory/${prod.id}/`, payload);
            setStatus({ message: `¡Guardado!`, isError: false });
            if (onUpdate) onUpdate();
            if (indiceActual === colaProductos.length - 1) {
                setTimeout(closeModal, 1000);
            } else {
                setTimeout(() => {
                    setIndiceActual(indiceActual + 1);
                    setStatus({ message: null, isError: false });
                }, 600);
            }
        } catch (err) { setStatus({ message: "Error", isError: true }); }
        finally { setLoading(false); }
    };

    const productoEnEdicion = colaProductos[indiceActual];

    return (
        <div className="flex flex-col h-full overflow-hidden">
            {/* BUSCADOR - Sin desenfoque */}
            <div className="flex-none mb-4">
                <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <Search className="group-focus-within:text-purple-600" size={18} style={{ color: '#94a3b8' }} />
                    </div>
                    <input
                        type="text" value={busqueda}
                        onChange={(e) => {
                            setBusqueda(e.target.value);
                            if (e.target.value.trim().length > 0) {
                                setSugerencias(listaProductos.filter(p => p.product.toLowerCase().includes(e.target.value.toLowerCase())).slice(0, 5));
                            } else { setSugerencias([]); }
                        }}
                        placeholder="Buscar producto..."
                        className="w-full pl-12 pr-4 py-3 bg-gray-100 border-2 border-transparent rounded-full outline-none text-sm font-bold transition-all focus:bg-white focus:border-purple-200"
                    />
                    {sugerencias.length > 0 && (
                        <div className="absolute z-[130] w-full mt-1 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
                            {sugerencias.map(p => (
                                <div key={p.id} onClick={() => agregarACola(p)} className="p-3 hover:bg-purple-50 cursor-pointer flex justify-between items-center text-[11px] border-b border-gray-50 last:border-none">
                                    <span className="font-bold text-gray-700">{p.product}</span>
                                    <span className="font-black text-purple-600">${p.price}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* PESTAÑAS */}
            <div className="flex-none flex gap-2 overflow-x-auto pb-3 scrollbar-hide px-1">
                {colaProductos.map((p, idx) => (
                    <button
                        key={p.id} type="button" onClick={() => setIndiceActual(idx)}
                        className={`flex-shrink-0 flex items-center px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-wider border-2 transition-all ${idx === indiceActual ? 'text-white border-transparent shadow-md' : 'bg-gray-100 text-gray-400 border-transparent'
                            }`}
                        style={{ backgroundColor: idx === indiceActual ? primaryColor : undefined }}
                    >
                        <span className="max-w-[80px] truncate">{p.product}</span>
                        <X size={12} className="ml-2" onClick={(e) => quitarDeCola(e, p.id)} />
                    </button>
                ))}
            </div>

            {/* FORMULARIO */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {productoEnEdicion ? (
                    <form onSubmit={handleSubmitActual} className="bg-white p-5 md:p-7 rounded-[35px] border border-gray-100 shadow-sm space-y-5">
                        <div className="flex justify-between items-center px-1">
                            <span style={{ color: primaryColor }} className="text-[9px] font-black tracking-widest uppercase">ITEM {indiceActual + 1} / {colaProductos.length}</span>
                            <div className="flex gap-3 text-gray-300">
                                <ChevronLeft className="cursor-pointer hover:text-purple-600" size={22} onClick={() => setIndiceActual(Math.max(0, indiceActual - 1))} />
                                <ChevronRight className="cursor-pointer hover:text-purple-600" size={22} onClick={() => setIndiceActual(Math.min(colaProductos.length - 1, indiceActual + 1))} />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            <div>
                                <label className="text-[9px] font-black text-gray-400 uppercase ml-3 mb-1 block">Nombre</label>
                                <input
                                    className="w-full p-3.5 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-purple-200 outline-none font-bold text-gray-700 text-xs transition-all"
                                    value={productoEnEdicion.product} onChange={(e) => handleInputChange('product', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[9px] font-black text-gray-400 uppercase ml-3 mb-1 block">Precio</label>
                                    <input style={{ color: primaryLight }} type="number" step="0.01" className="w-full p-3.5 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-purple-200 outline-none font-bold text-xs" value={productoEnEdicion.price} onChange={(e) => handleInputChange('price', e.target.value)} />
                                </div>
                                <div>
                                    <label className="text-[9px] font-black text-gray-400 uppercase ml-3 mb-1 block">Stock</label>
                                    <input style={{ color: primaryLight }} type="number" className="w-full p-3.5 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-purple-200 outline-none font-bold text-xs" value={productoEnEdicion.stock} onChange={(e) => handleInputChange('stock', e.target.value)} />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                {/* Selector de Categoría */}
                                <CustomSelect
                                    label="Categoría"
                                    placeholder="Sin Categoría"
                                    value={productoEnEdicion.id_category}
                                    onChange={(e) => handleInputChange('id_category', e.target.value)}
                                    options={categorias} // Pasa el array de categorías directamente
                                />

                                {/* Selector de Estado */}
                                <CustomSelect
                                    label="Estado"
                                    value={productoEnEdicion.in_stock}
                                    onChange={(e) => handleInputChange('in_stock', e.target.value)}
                                    options={[
                                        { value: 'Disponible', label: 'Disponible' },
                                        { value: 'Pendiente', label: 'Pendiente' },
                                        { value: 'Agotado', label: 'Agotado' }
                                    ]}
                                />
                            </div>
                        </div>

                        <button
                            type="submit" disabled={loading}
                            className="w-full text-white p-4 rounded-full font-black uppercase tracking-widest text-xs transition-all shadow-lg hover:brightness-110 active:scale-95 disabled:opacity-50"
                            style={{ backgroundColor: primaryColor }}
                        >
                            {loading ? "..." : "GUARDAR"}
                        </button>
                    </form>
                ) : (
                    <div className="h-40 flex flex-col items-center justify-center border-2 border-dashed border-gray-100 rounded-[30px] text-gray-300">
                        <Search size={30} className="mb-2 opacity-10" />
                        <p className="text-[9px] font-black uppercase tracking-widest text-center px-4">Busca y añade productos</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export const ActualizarProducto = ({ onUpdate }) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="w-full">
            <button
                onClick={() => setOpen(true)}
                className="w-full p-4 text-white font-black rounded-xl shadow-md transition-all active:scale-95 text-[11px] tracking-widest uppercase"
                style={{ backgroundColor: primaryColor }}
            >
                ✎ Gestión Masiva
            </button>

            {open && (
                /* OVERLAY - Quité backdrop-blur-sm y reduje la opacidad a black/50 */
                <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/50">
                    <div className="bg-[#fafaff] p-6 md:p-10 rounded-[45px] w-full max-w-xl relative shadow-2xl flex flex-col max-h-[85vh]">
                        <button onClick={() => setOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-purple-600 transition-colors">
                            <X size={20} />
                        </button>

                        <div className="mb-5 flex-none text-center md:text-left">
                            <h2 className="text-2xl font-black text-gray-800 tracking-tight uppercase">
                                Editor <span style={{ color: primaryColor }}>Masivo</span>
                            </h2>
                        </div>

                        <FormularioActualizarMasivo closeModal={() => setOpen(false)} onUpdate={onUpdate} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default ActualizarProducto;