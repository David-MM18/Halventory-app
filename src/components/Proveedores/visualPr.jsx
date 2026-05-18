import React, { useState, useMemo, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Search, Loader2, TrendingUp } from 'lucide-react';
import MenuApp from '../Menu/Menu';
import Table from "../Table/Table";
import PriceComparisonModal from './componentes/PriceComparisonModal';
import EliminarProveedor from "./componentes/EliminarProveedor";
import AgregarProveedor from "./componentes/NuevoProveedor";
import ActualizarProveedor from "./componentes/ActualizarProveedor";
// 1. Asegúrate de que la ruta de importación sea la correcta
import SupplierPricesModal from './componentes/SupplierPricesModal';

const API_BASE = 'http://127.0.0.1:8000/api';

export const VisualProvee = () => {
    const [proveedores, setProveedores] = useState([]);
    const [selectedSuppliers, setSelectedSuppliers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    // Estado para el modal de comparación (General)
    const [modal, setModal] = useState({ isOpen: false, data: [], loading: false, error: null });

    // 2. Estado para el modal de precios de UN SOLO proveedor
    const [priceModal, setPriceModal] = useState({ isOpen: false, id: null, name: '' });

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await axios.get(`${API_BASE}/readList/suppliers/list/`);
                setProveedores(res.data);
            } catch (e) { console.error(e); }
            finally { setLoading(false); }
        };
        fetch();
    }, []);

    const handleSelect = useCallback((id) => {
        const numId = parseInt(id);
        setSelectedSuppliers(prev =>
            prev.includes(numId) ? prev.filter(i => i !== numId) : [...prev, numId]
        );
    }, []);

    const handleCompare = async () => {
        setModal({ isOpen: true, data: [], loading: true, error: null });
        try {
            const ids = selectedSuppliers.join(',');
            const res = await axios.get(`${API_BASE}/compare/productos/?proveedores=${ids}`);
            setModal(prev => ({ ...prev, data: res.data.results || res.data, loading: false }));
        } catch (e) {
            setModal(prev => ({ ...prev, loading: false, error: "Error al cargar comparativa" }));
        }
    };

    const filtered = useMemo(() => {
        const q = searchTerm.toLowerCase();
        return proveedores.filter(p => p.supplier?.toLowerCase().includes(q) || p.email?.toLowerCase().includes(q));
    }, [proveedores, searchTerm]);

    const columns = useMemo(() => [
        {
            field: 'select', header: '🛒', width: '60px',
            render: (row) => (
                <input type="checkbox" className="w-5 h-5 cursor-pointer accent-purple-600"
                    checked={selectedSuppliers.includes(parseInt(row.id))}
                    onChange={() => handleSelect(row.id)} />
            )
        },
        {
            header: 'Acción',
            width: '150px',
            isButton: true,
            buttonText: 'Ver Precios', // 3. Cambiamos el texto del botón
            buttonAction: (row) => {
                // 4. Abrimos el modal específico de precios
                setPriceModal({
                    isOpen: true,
                    id: row.id,
                    name: row.supplier
                });
            }
        },
        { field: 'supplier', header: 'Proveedor', width: '250px' },
        { field: 'phone_number', header: 'Contacto', width: '150px' },
        { field: 'email', header: 'Email', width: '200px' }
    ], [selectedSuppliers, handleSelect]);

    return (
        <MenuApp>
            <div className="container-div-visual-general p-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                    <aside className="lg:col-span-1 space-y-4">
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                            <h2 className="font-black text-gray-800 mb-4 uppercase tracking-wider">Gestión</h2>
                            <div className="flex flex-col gap-3">
                                <AgregarProveedor />
                                <ActualizarProveedor />
                                <EliminarProveedor />
                            </div>
                        </div>
                    </aside>

                    <main className="lg:col-span-3 space-y-4">
                        <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border">
                            <div className="flex-grow flex items-center bg-gray-50 px-4 py-2 rounded-xl border focus-within:ring-2 ring-purple-200">
                                <Search className="text-gray-400 mr-2" size={18} />
                                <input className="bg-transparent outline-none w-full" placeholder="Buscar..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                            </div>
                            <button
                                onClick={handleCompare}
                                disabled={selectedSuppliers.length === 0}
                                className="flex items-center gap-2 px-6 py-2 bg-purple-600 text-white font-bold rounded-xl disabled:bg-gray-200 disabled:text-gray-400 transition-all shadow-md hover:bg-purple-700"
                            >
                                <TrendingUp size={18} /> COMPARAR ({selectedSuppliers.length})
                            </button>
                        </div>

                        {loading ? (
                            <div className="flex justify-center p-20"><Loader2 className="animate-spin text-purple-600" size={40} /></div>
                        ) : (
                            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border">
                                <Table data={filtered} columns={columns} />
                            </div>
                        )}
                    </main>
                </div>
            </div>

            {/* 5. MODAL DE PRECIOS POR PROVEEDOR (NUEVO) */}
            <SupplierPricesModal
                isOpen={priceModal.isOpen}
                supplierId={priceModal.id}
                supplierName={priceModal.name}
                closeModal={() => setPriceModal(prev => ({ ...prev, isOpen: false }))}
            />

            {/* MODAL DE COMPARACIÓN (EXISTENTE) */}
            <PriceComparisonModal
                isOpen={modal.isOpen}
                productos={modal.data} 
                loading={modal.loading}
                error={modal.error}
                closeModal={() => setModal(prev => ({ ...prev, isOpen: false }))}
            />
        </MenuApp>
    );
};

export default VisualProvee;