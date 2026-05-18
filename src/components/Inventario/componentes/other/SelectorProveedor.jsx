import React, { useState } from "react";
import { ChevronDownIcon, MagnifyingGlassIcon, UserIcon, CheckIcon } from '@heroicons/react/24/outline';

const SelectorProveedor = ({ 
    pedido, 
    setPedido, 
    proveedores, 
    color = "#7c3aed", // Color base (ej: Morado)
    colorTexto = "#0f172a" 
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [busqueda, setBusqueda] = useState("");

    // Generamos una versión muy clara del color base para los fondos (10% de opacidad)
    const colorSuave = `${color}15`; 

    const filtered = proveedores.filter(p => 
        (p.supplier || p.name || "").toLowerCase().includes(busqueda.toLowerCase())
    );

    const seleccionar = (p) => {
        setPedido(prev => ({
            ...prev,
            proveedorId: p.id,
            proveedorNombre: p.supplier || p.name,
            items: [] 
        }));
        setIsOpen(false);
        setBusqueda("");
    };

    return (
        <div className="md:col-span-2 flex flex-col relative">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">
                Proveedor Seleccionado
            </label>

            {/* BOTÓN PRINCIPAL */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full h-14 px-5 rounded-2xl border-2 flex items-center justify-between transition-all bg-white shadow-sm hover:shadow-md"
                style={{ 
                    borderColor: isOpen ? color : '#f1f5f9',
                    // Si está abierto, le damos un ligero resplandor del color base
                    boxShadow: isOpen ? `0 0 20px ${color}20` : 'none'
                }}
            >
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: colorSuave }}>
                        <UserIcon className="w-5 h-5" style={{ color: color }} />
                    </div>
                    <span className="font-bold text-sm" style={{ color: pedido.proveedorNombre ? colorTexto : '#94a3b8' }}>
                        {pedido.proveedorNombre || "Selecciona un proveedor..."}
                    </span>
                </div>
                <ChevronDownIcon 
                    className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
                    style={{ color: color }} 
                />
            </button>

            {isOpen && (
                <>
                    {/* Fondo para cerrar al hacer clic fuera */}
                    <div className="fixed inset-0 z-[100]" onClick={() => setIsOpen(false)} />
                    
                    {/* PANEL DESPLEGABLE */}
                    <div className="absolute top-[115%] left-0 w-full bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 z-[110] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        
                        {/* Buscador con fondo sutil del color base */}
                        <div className="p-5 border-b border-slate-50" style={{ backgroundColor: `${color}05` }}>
                            <div className="relative">
                                <MagnifyingGlassIcon className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                                <input 
                                    autoFocus
                                    type="text"
                                    placeholder="Buscar por nombre..."
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                    className="w-full h-11 pl-11 pr-4 bg-white border-2 rounded-2xl text-sm font-bold outline-none transition-all"
                                    style={{ 
                                        color: colorTexto,
                                        borderColor: busqueda ? color : '#e2e8f0'
                                    }}
                                />
                            </div>
                        </div>

                        {/* LISTA DE RESULTADOS */}
                        <div className="max-h-64 overflow-y-auto p-3 bg-white">
                            {filtered.length > 0 ? (
                                filtered.map(p => {
                                    const esSeleccionado = pedido.proveedorId === p.id;
                                    return (
                                        <button
                                            key={p.id}
                                            onClick={() => seleccionar(p)}
                                            className="w-full flex items-center justify-between p-4 mb-1 rounded-2xl transition-all group"
                                            style={{ 
                                                // Si está seleccionado, fondo suave. Si no, transparente y hover suave.
                                                backgroundColor: esSeleccionado ? colorSuave : 'transparent',
                                            }}
                                        >
                                            <div className="flex flex-col items-start">
                                                <span className="text-sm font-black uppercase tracking-tight" style={{ color: esSeleccionado ? color : colorTexto }}>
                                                    {p.supplier || p.name}
                                                </span>
                                                <span className="text-[10px] text-slate-400 font-bold">ID: {p.id}</span>
                                            </div>
                                            
                                            {esSeleccionado && (
                                                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                                                    <CheckIcon className="w-5 h-5" style={{ color: color }} />
                                                </div>
                                            )}
                                        </button>
                                    );
                                })
                            ) : (
                                <div className="p-10 text-center">
                                    <p className="text-xs font-black text-slate-300 uppercase tracking-widest">Sin coincidencias</p>
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default SelectorProveedor;