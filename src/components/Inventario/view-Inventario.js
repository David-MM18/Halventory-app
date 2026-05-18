import React, { useState, useMemo, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Search, Loader2, Package, AlertTriangle, Filter } from 'lucide-react';
import MenuApp from '../Menu/Menu';
import Table from "../Table/Table";

// Verifica que estas rutas y nombres de archivos sean exactos en tu carpeta
import "./css/view-Inventario.css";
import EliminarProducto from "./componentes/EliminarProducto";
import AgregarProducto from "./componentes/NuevoProducto";
import ActualizarProducto from "./componentes/ActualizarProducto";
import AgregarPedido from './componentes/NuevoPedido';

const API_BASE = 'http://127.0.0.1:8000/api/inventario/';

export const VisualInventario = () => {
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterLowStock, setFilterLowStock] = useState(false);

    const fetchInventory = useCallback(async () => {
        setLoading(true);
        try {
            // CAMBIO: Usamos 'inventory/' que es el endpoint real de tus productos
            const res = await axios.get(`${API_BASE}inventory/`);
            const dataValidada = res.data.results ? res.data.results : (Array.isArray(res.data) ? res.data : []);
            setProductos(dataValidada);
        } catch (e) {
            console.error("Error cargando inventario:", e);
            setProductos([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchInventory();
    }, [fetchInventory]);

    const filtered = useMemo(() => {
        const listaSura = Array.isArray(productos) ? productos : [];
        let result = listaSura;
        const q = searchTerm.toLowerCase().trim();

        if (q) {
            result = result.filter(p =>
                // PROTECCIÓN: Usamos (p.X || "") para evitar el error toLowerCase de undefined
                (p.product || "").toLowerCase().includes(q) ||
                (p.id || "").toString().includes(q) ||
                (p.category_name || "").toLowerCase().includes(q)
            );
        }

        if (filterLowStock) {
            result = result.filter(p => p.stock <= 5);
        }

        return result;
    }, [productos, searchTerm, filterLowStock]);

    const columns = useMemo(() => [
        {
            field: 'id',
            header: 'SKU/ID',
            width: '120px',
            render: (row) => <span className="font-mono text-xs text-gray-500">{row.id}</span>
        },
        {
            field: 'product',
            header: 'Producto',
            width: '250px',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="font-bold text-gray-800">{row.product}</span>
                    <span className="text-xs text-purple-500 font-medium">{row.category_name || 'Sin Categoría'}</span>
                </div>
            )
        },
        {
            field: 'price',
            header: 'Precio',
            width: '120px',
            render: (row) => <span className="text-green-600 font-bold">${Number(row.price || 0).toFixed(2)}</span>
        },
        {
            field: 'stock',
            header: 'Stock',
            width: '120px',
            render: (row) => (
                <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full font-black ${row.stock <= 5 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-700'
                        }`}>
                        {row.stock}
                    </span>
                    {row.stock <= 5 && <AlertTriangle size={16} className="text-red-500 animate-pulse" />}
                </div>
            )
        },
        {
            field: 'in_stock',
            header: 'Estado',
            width: '150px',
            render: (row) => {
                // Convertimos a string y limpiamos
                const valorRaw = String(row.in_stock).toLowerCase().trim();
                console.log("Valor de in_stock:", valorRaw);
                let colorClass = 'text-red-500';
                let statusText = '○ Agotado';

                // Lógica de comparación robusta
                if (valorRaw === 'pendiente') {
                    colorClass = 'text-orange-500';
                    statusText = '◑ Pendiente';
                } else if (valorRaw === 'disponible' || valorRaw === 'true') {
                    colorClass = 'text-green-500';
                    statusText = '● Disponible';
                } else if (valorRaw === 'agotado' || valorRaw === 'false') {
                    colorClass = 'text-red-500';
                    statusText = '○ Agotado';
                }

                return (
                    <span className={`text-xs font-bold uppercase tracking-widest ${colorClass}`}>
                        {statusText}
                    </span>
                );
            }
        }
    ], []);

    return (
        <MenuApp>
            <div className="container-div-visual-general p-6 bg-gray-50 min-h-screen">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <aside className="lg:col-span-1 space-y-4">
                        <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
                            <div className="flex items-center gap-2 mb-6">
                                <Package className="text-purple-600" />
                                <h2 className="font-black text-gray-800 uppercase tracking-tighter text-xl">Inventario</h2>
                            </div>

                            <div className="flex flex-col gap-3">
                                <AgregarProducto onUpdate={fetchInventory} />
                                <ActualizarProducto onUpdate={fetchInventory} />
                                <EliminarProducto onUpdate={fetchInventory} />
                                <AgregarPedido onUpdate={fetchInventory} />
                            </div>

                            <hr className="my-6 border-gray-100" />

                            <div className="space-y-4">
                                <button
                                    onClick={() => setFilterLowStock(!filterLowStock)}
                                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${filterLowStock ? 'bg-red-50 border-red-200 text-red-600' : 'bg-gray-50 border-gray-100 text-gray-500'
                                        }`}
                                >
                                    <span className="text-sm font-bold">Stock Crítico (≤ 5)</span>
                                    <AlertTriangle size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="bg-purple-600 p-6 rounded-3xl shadow-lg text-white">
                            <p className="text-purple-200 text-xs font-bold uppercase">Total Productos</p>
                            <h3 className="text-4xl font-black">{productos?.length || 0}</h3>
                        </div>
                    </aside>

                    <main className="lg:col-span-3 space-y-4">
                        <div className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
                            <div className="flex-grow flex items-center bg-gray-50 px-5 py-3 rounded-2xl border border-gray-100 focus-within:ring-2 ring-purple-200 transition-all">
                                <Search className="text-gray-400 mr-3" size={20} />
                                <input
                                    className="bg-transparent outline-none w-full text-gray-700 font-medium"
                                    placeholder="Buscar por nombre, SKU o categoría..."
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-2xl border border-purple-100">
                                <Filter size={18} />
                                <span className="text-sm font-bold">{filtered.length} Resultados</span>
                            </div>
                        </div>

                        {loading ? (
                            <div className="flex flex-col justify-center items-center p-20 space-y-4">
                                <Loader2 className="animate-spin text-purple-600" size={50} />
                                <p className="text-gray-400 font-bold animate-pulse">Sincronizando inventario...</p>
                            </div>
                        ) : (
                            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                                {filtered && filtered.length > 0 ? (
                                    <Table data={filtered} columns={columns} />
                                ) : (
                                    <div className="p-20 text-center text-gray-400">
                                        <Package className="mx-auto mb-4 opacity-20" size={64} />
                                        <p className="font-medium">No se encontraron productos en el inventario.</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </MenuApp>
    );
};

export default VisualInventario;