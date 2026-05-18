import React, { useMemo } from 'react';
import { DollarSign, X, Loader2, AlertTriangle, Award } from 'lucide-react';

const PriceComparisonModal = ({ isOpen, productos = [], closeModal, loading, error }) => {
    
    // 1. Extraer nombres de proveedores con seguridad absoluta
    const supplierNames = useMemo(() => {
        // Si no hay productos o el primero no tiene la lista de precios, devolvemos array vacío
        if (!productos || productos.length === 0 || !productos[0]?.precios) {
            return [];
        }
        return productos[0].precios.map(p => p.proveedor);
    }, [productos]);

    // 2. Si el modal no está abierto, no renderizamos NADA
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
                
                {/* Cabecera */}
                <div className="p-6 border-b flex justify-between items-center bg-gradient-to-r from-gray-50 to-white">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                            <DollarSign className="text-green-600" /> Análisis Comparativo
                        </h2>
                        <p className="text-sm text-gray-500">Comparando precios entre proveedores seleccionados</p>
                    </div>
                    <button onClick={closeModal} className="p-2 hover:bg-gray-100 rounded-full transition text-gray-400">
                        <X size={24} />
                    </button>
                </div>

                {/* Contenido */}
                <div className="p-6 overflow-auto flex-grow bg-white">
                    {loading ? (
                        <div className="flex flex-col items-center py-20">
                            <Loader2 className="animate-spin text-purple-600 w-12 h-12 mb-4" />
                            <p className="text-gray-600 font-medium">Calculando el mejor ahorro...</p>
                        </div>
                    ) : error ? (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 flex items-center gap-3">
                            <AlertTriangle /> {error}
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="sticky top-0 bg-white z-10">
                                    <tr className="border-b-2 border-gray-100">
                                        <th className="p-4 text-xs font-black uppercase text-gray-400 tracking-wider">Producto</th>
                                        <th className="p-4 text-xs font-black uppercase text-green-600 tracking-wider">Mejor Precio</th>
                                        {supplierNames.map(name => (
                                            <th key={name} className="p-4 text-xs font-black uppercase text-gray-400 tracking-wider text-right">{name}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {productos.map((item, idx) => (
                                        <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                                            <td className="p-4">
                                                <span className="font-semibold text-gray-700">{item.producto}</span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex flex-col">
                                                    <span className="text-lg font-bold text-green-600">${item.mejor_precio.toFixed(2)}</span>
                                                    {/* Buscamos quién es el dueño del mejor precio */}
                                                    <span className="text-[10px] font-bold text-blue-500 uppercase flex items-center gap-1">
                                                       <Award size={10} /> {item.precios.find(p => p.precio === item.mejor_precio)?.proveedor}
                                                    </span>
                                                </div>
                                            </td>
                                            {supplierNames.map(sName => {
                                                const pData = item.precios.find(p => p.proveedor === sName);
                                                const isWinner = pData?.precio === item.mejor_precio;
                                                return (
                                                    <td key={sName} align="right" className={`p-4 ${isWinner ? 'bg-green-50/50' : ''}`}>
                                                        <span className={`text-sm ${isWinner ? 'font-black text-green-700' : 'text-gray-500'}`}>
                                                            {pData ? `$${pData.precio.toFixed(2)}` : '---'}
                                                        </span>
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 border-t bg-gray-50 flex justify-between items-center px-8">
                    <p className="text-xs text-gray-400">Total de productos comparados: {productos.length}</p>
                    <button onClick={closeModal} className="px-8 py-2.5 bg-gray-900 text-white font-bold rounded-xl hover:bg-black hover:shadow-lg transition-all active:scale-95">
                        Entendido
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PriceComparisonModal;