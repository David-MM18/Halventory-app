import React, { useState, useEffect } from "react";
import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000/api/inventario/';

const FormularioAgregarProducto = ({ closeModal, onUpdate }) => {
    const [formData, setFormData] = useState({
        codigo: '',
        nombre: '',
        precio: '',
        stock: '', // 1. Agregado al estado
        categoriaId: '',
    });

    const [categorias, setCategorias] = useState([]);
    const [status, setStatus] = useState({ message: null, isError: false });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchCats = async () => {
            try {
                const res = await axios.get(`${API_BASE}categories/`);
                const data = res.data.results || res.data;
                setCategorias(data.map(c => ({ id: c.id, nombre: c.category })));
            } catch (err) { console.error("Error cats:", err); }
        };
        fetchCats();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Validación: Ahora incluimos stock
        if (!formData.codigo || !formData.nombre || !formData.categoriaId || formData.stock === '') {
            setStatus({ message: "Completa los campos obligatorios", isError: true });
            return;
        }

        setLoading(true);
        try {
            const payload = {
                id: formData.codigo,
                product: formData.nombre,
                price: parseFloat(formData.precio) || 0,
                stock: parseInt(formData.stock) || 0, // 2. Enviamos el valor real del input
                id_category: formData.categoriaId,
                in_stock: parseInt(formData.stock) > 0 // Se marca disponible si hay más de 0
            };

            await axios.post(`${API_BASE}inventory/`, payload);
            
            setStatus({ message: "¡Producto guardado!", isError: false });
            if (onUpdate) onUpdate(); 
            setTimeout(closeModal, 1000);
        } catch (err) {
            setStatus({ message: "Error al guardar (SKU duplicado?)", isError: true });
        } finally { setLoading(false); }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
            {status.message && (
                <div className={`p-3 rounded-lg text-sm ${status.isError ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                    {status.message}
                </div>
            )}
            
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase">SKU *</label>
                    <input name="codigo" onChange={e => setFormData({...formData, codigo: e.target.value})} className="w-full p-2 border rounded-xl" placeholder="Código" />
                </div>
                <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase">Nombre *</label>
                    <input name="nombre" onChange={e => setFormData({...formData, nombre: e.target.value})} className="w-full p-2 border rounded-xl" placeholder="Nombre" />
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                {/* 3. Inputs de Precio y Stock en una sola fila */}
                <div className="col-span-1">
                    <label className="block text-xs font-bold text-gray-400 uppercase">Precio</label>
                    <input type="number" name="precio" placeholder="0.00" onChange={e => setFormData({...formData, precio: e.target.value})} className="w-full p-2 border rounded-xl" />
                </div>
                <div className="col-span-1">
                    <label className="block text-xs font-bold text-gray-400 uppercase">Stock *</label>
                    <input type="number" name="stock" placeholder="Cant." onChange={e => setFormData({...formData, stock: e.target.value})} className="w-full p-2 border rounded-xl bg-purple-50 focus:bg-white" />
                </div>
                <div className="col-span-1">
                    <label className="block text-xs font-bold text-gray-400 uppercase">Categoría</label>
                    <select 
                        onChange={e => setFormData({...formData, categoriaId: e.target.value})}
                        className="w-full p-2 border rounded-xl bg-white text-sm"
                    >
                        <option value="">...</option>
                        {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                    </select>
                </div>
            </div>

            <button disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-xl font-black transition-colors shadow-lg">
                {loading ? "PROCESANDO..." : "REGISTRAR PRODUCTO"}
            </button>
        </form>
    );
};

export const AgregarProducto = ({ onUpdate }) => {
    const [open, setOpen] = useState(false);
    return (
        <>
            <button onClick={() => setOpen(true)} className="bg-purple-600 text-white p-3 rounded-xl w-full font-bold shadow-lg">+ Nuevo Producto</button>
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-md relative">
                        <button onClick={() => setOpen(false)} className="absolute top-4 right-4 text-gray-400">✕</button>
                        <h2 className="text-xl font-black mb-4">NUEVO PRODUCTO</h2>
                        <FormularioAgregarProducto closeModal={() => setOpen(false)} onUpdate={onUpdate} />
                    </div>
                </div>
            )}
        </>
    );
};
export default AgregarProducto;