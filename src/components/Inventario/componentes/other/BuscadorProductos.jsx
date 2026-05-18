import React from "react";
import { MagnifyingGlassIcon, PlusCircleIcon, SparklesIcon } from '@heroicons/react/24/outline';

const BuscadorProductos = ({ 
    pedido, 
    setPedido, 
    productos, 
    searchTerm, 
    setSearchTerm, 
    showList, 
    setShowList, 
    color = "#7c3aed", 
    colorTexto = "#0f172a" 
}) => {
    const colorSuave = `${color}15`;

    // Filtramos los productos que coinciden con la búsqueda Y que no han sido añadidos aún
    const available = productos.filter(prod => 
        (prod.name || prod.product || "").toLowerCase().includes(searchTerm.toLowerCase()) &&
        !pedido.items.find(item => item.id === prod.id)
    );

    const agregarProducto = (prod) => {
        setPedido(prev => ({
            ...prev, 
            items: [
                ...prev.items, 
                { 
                    id: prod.id, 
                    nombre: prod.product_name || prod.product, 
                    cantidad: 1, 
                    costo: prod.price || 0 
                }
            ]
        }));
        setSearchTerm('');
        setShowList(false);
    };

    return (
        <div className="relative mb-6">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block ml-1">
                Añadir Productos al Pedido
            </label>
            
            <div className="relative group">
                <div 
                    className="absolute left-4 top-3.5 w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                    style={{ backgroundColor: searchTerm ? colorSuave : 'transparent' }}
                >
                    <MagnifyingGlassIcon 
                        className="w-4 h-4 transition-colors" 
                        style={{ color: searchTerm ? color : '#94a3b8' }} 
                    />
                </div>
                
                <input 
                    disabled={!pedido.proveedorId}
                    placeholder={pedido.proveedorId ? "Haz clic para ver productos o escribe para buscar..." : "⚠️ Selecciona un proveedor primero"}
                    value={searchTerm}
                    // Al hacer clic o foco, abrimos la lista
                    onFocus={() => setShowList(true)}
                    onChange={(e) => { setSearchTerm(e.target.value); setShowList(true); }}
                    className="w-full h-14 pl-14 pr-4 rounded-2xl font-bold text-sm outline-none border-2 transition-all bg-white"
                    style={{ 
                        color: colorTexto,
                        borderColor: showList && pedido.proveedorId ? color : '#f1f5f9',
                        boxShadow: showList && pedido.proveedorId ? `0 10px 25px -5px ${color}20` : 'none'
                    }}
                />
            </div>
            
            {/* PANEL DE RESULTADOS: Ahora se muestra si showList es true y hay un proveedor */}
            {showList && pedido.proveedorId && (
                <>
                    {/* Overlay para cerrar al hacer clic fuera */}
                    <div className="fixed inset-0 z-[80]" onClick={() => setShowList(false)} />
                    
                    <div 
                        className="absolute z-[90] w-full mt-2 bg-white border border-slate-100 rounded-[2rem] overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200"
                    >
                        <div className="max-h-60 overflow-y-auto p-2">
                            {/* Cabecera informativa dentro del panel */}
                            <div className="px-4 py-2 mb-1 border-b border-slate-50 flex justify-between items-center">
                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                    {searchTerm ? `Resultados: ${available.length}` : "Todos los productos disponibles"}
                                </span>
                            </div>

                            {available.length > 0 ? (
                                available.map(prod => (
                                    <button 
                                        key={prod.id} 
                                        onClick={() => agregarProducto(prod)} 
                                        className="w-full p-4 flex justify-between items-center rounded-2xl transition-all group hover:bg-slate-50"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 group-hover:bg-white transition-colors">
                                                <SparklesIcon className="w-4 h-4 text-slate-400" />
                                            </div>
                                            <div className="flex flex-col items-start text-left">
                                                <span className="font-black text-sm uppercase tracking-tight text-slate-900">
                                                    {prod.product_name || prod.product}
                                                </span>
                                                <span className="text-[10px] font-bold text-slate-400">
                                                    Precio: ${prod.price || 0}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        <div 
                                            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all group-hover:scale-110"
                                            style={{ backgroundColor: colorSuave }}
                                        >
                                            <PlusCircleIcon className="w-6 h-6" style={{ color: color }} />
                                        </div>
                                    </button>
                                ))
                            ) : (
                                <div className="p-10 text-center">
                                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
                                        {searchTerm ? "No hay coincidencias" : "No hay productos disponibles"}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default BuscadorProductos;