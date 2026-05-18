import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X, Loader2, Package } from 'lucide-react';
import Table from '../../Table/Table'; // Reutilizamos tu componente de tabla

const SupplierPricesModal = ({ isOpen, closeModal, supplierId, supplierName }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isOpen && supplierId) {
            const fetchPrices = async () => {
                setLoading(true);
                setError(null);
                try {
                    // Endpoint que creamos en Django para ver productos de un proveedor
                    const res = await axios.get(`http://127.0.0.1:8000/api/readList/suppliers/${supplierId}/products/`);
                    setProducts(res.data);
                } catch (err) {
                    setError("No se pudieron cargar los precios de este proveedor.");
                } finally {
                    setLoading(false);
                }
            };
            fetchPrices();
        }
    }, [isOpen, supplierId]);

    if (!isOpen) return null;

    const columns = [
        { field: 'product_name', header: 'Producto', width: '300px' },
        {
            field: 'price',
            header: 'Precio',
            width: '150px',
            render: (row) => {
                // Convertimos a número por si llega como string y fijamos 2 decimales
                const precioFormateado = parseFloat(row.price).toFixed(2);
                return (
                    <span className="font-bold text-green-600">
                        $ {Number(precioFormateado).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                );
            }
        }
    ];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

                {/* Header del Modal */}
                <div className="bg-purple-600 p-6 flex justify-between items-center text-white">
                    <div className="flex items-center gap-3">
                        <Package size={24} />
                        <div>
                            <h2 className="text-xl font-bold leading-tight">Lista de Precios</h2>
                            <p className="text-purple-100 text-sm">{supplierName}</p>
                        </div>
                    </div>
                    <button onClick={closeModal} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Contenido */}
                <div className="p-6 overflow-y-auto flex-grow bg-gray-50">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 text-purple-600">
                            <Loader2 className="animate-spin mb-2" size={40} />
                            <p className="font-medium">Consultando base de datos...</p>
                        </div>
                    ) : error ? (
                        <div className="text-center py-10 text-red-500 bg-red-50 rounded-2xl border border-red-100">
                            {error}
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
                            <Table data={products} columns={columns} />
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 bg-white border-t text-right">
                    <button
                        onClick={closeModal}
                        className="px-6 py-2 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SupplierPricesModal;