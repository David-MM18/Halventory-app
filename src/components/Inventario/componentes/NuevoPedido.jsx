import React, { useState, useEffect } from "react";
import axios from 'axios';
import { ShoppingCartIcon, XMarkIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import SelectorProveedor from "./other/SelectorProveedor";
import BuscadorProductos from "./other/BuscadorProductos";
import TablaItemsPedido from "./other/TablaItemsPedido";

const API_BASE = 'http://127.0.0.1:8000/api/readList/';


const VentanaRegistroPedido = ({ closeModal, onUpdate }) => {
    const colorPrincipal = "#7c3aed";
    const colorTexto = "#0f172a";

    const [proveedores, setProveedores] = useState([]);
    const [productos, setProductos] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showList, setShowList] = useState(false);
    const [isLoading, setIsLoading] = useState(false); // Estado para evitar doble clic

    const [pedido, setPedido] = useState({
        proveedorId: '',
        proveedorNombre: '',
        items: [],
        numeroDocumento: `PED-${Date.now().toString().slice(-6)}`,
    });

    useEffect(() => {
        axios.get(`${API_BASE}suppliers/list/`).then(res => setProveedores(res.data));
    }, []);

    useEffect(() => {
        if (!pedido.proveedorId) return;
        axios.get(`${API_BASE}suppliers/${pedido.proveedorId}/products/`).then(res => setProductos(res.data));
    }, [pedido.proveedorId]);

    const total = pedido.items.reduce((sum, item) => sum + (item.cantidad * item.costo), 0);

    // FUNCIÓN PARA GUARDAR EN BASE DE DATOS
    const confirmarPedido = async () => {
        if (pedido.items.length === 0) return;
        setIsLoading(true);

        try {
            const API_WRITE = API_BASE.replace('api/readList/', 'lista/');

            // Construcción exacta según tus columnas de pgAdmin
            const encabezadoData = {
                id: pedido.numeroDocumento, // "PED-533842"
                id_supplier: pedido.proveedorId,
                date_register: new Date().toISOString().split('T')[0],
                total_amount: total,
                state: "Pendiente",
                description: `Pedido: ${pedido.numeroDocumento}`,
                quantity_product: pedido.items.length
            };

            // 1. Guardar Encabezado
            await axios.post(`${API_WRITE}compras/crear/`, encabezadoData);

            // 2. Guardar Detalles
            const detallesData = pedido.items.map(item => {
                // Aseguramos que sean números para evitar el 0
                const cant = Number(item.cantidad) || 0;
                const cost = Number(item.costo) || 0;
                const subtotal = cant * cost;

                return {
                    id_account_payable: pedido.numeroDocumento,
                    id_product: item.id,
                    quantity: cant,     // Esto irá a 'quantity_' en la DB
                    amount: subtotal    // Esto enviará el monto correcto
                };
            });

            // Debug: Verifica en consola antes de enviar
            console.log("Datos a enviar:", detallesData);

            await axios.post(`${API_WRITE}compras/registrar/`, detallesData);

            alert("Pedido registrado exitosamente.");
            closeModal();
            if (onUpdate) onUpdate();

        } catch (error) {
            console.error("Error detallado:", error.response?.data);
            alert(`Error al guardar: ${JSON.stringify(error.response?.data || "Error de servidor")}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-white gap-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                <div className="lg:col-span-3">
                    <SelectorProveedor
                        pedido={pedido} setPedido={setPedido}
                        proveedores={proveedores} color={colorPrincipal} colorTexto={colorTexto}
                    />
                </div>
                <div className="w-full">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block ml-1">Folio Interno</label>
                    <div className="h-14 flex items-center justify-center bg-slate-50 rounded-2xl border-2 border-slate-100 font-mono font-bold text-slate-500 gap-2">
                        <DocumentTextIcon className="w-4 h-4 opacity-40" />
                        {pedido.numeroDocumento}
                    </div>
                </div>
            </div>

            <BuscadorProductos
                pedido={pedido} setPedido={setPedido}
                productos={productos} searchTerm={searchTerm}
                setSearchTerm={setSearchTerm} showList={showList}
                setShowList={setShowList} color={colorPrincipal} colorTexto={colorTexto}
            />

            <TablaItemsPedido pedido={pedido} setPedido={setPedido} color={colorPrincipal} colorTexto={colorTexto} />

            <div className="mt-4 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-slate-100 pt-6 pb-2">
                <div className="flex items-center gap-4 bg-slate-900 rounded-[2.5rem] p-3 pr-10 text-white w-full md:w-auto shadow-2xl overflow-hidden relative group">
                    <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-full translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-700" />
                    <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: colorPrincipal }}>
                        <ShoppingCartIcon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase opacity-50 tracking-[0.2em]">Inversión Total</span>
                        <div className="text-2xl font-black">${total.toLocaleString()}</div>
                    </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <button
                        onClick={closeModal}
                        disabled={isLoading}
                        className="flex-1 md:flex-none px-8 font-black text-slate-400 uppercase text-[10px] tracking-widest hover:text-slate-900 transition-colors disabled:opacity-50"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={confirmarPedido}
                        disabled={pedido.items.length === 0 || isLoading}
                        className="flex-[2] md:flex-none h-16 px-12 rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest shadow-xl flex items-center justify-center gap-2 text-white transition-all active:scale-95 disabled:opacity-30"
                        style={{
                            backgroundColor: pedido.items.length > 0 ? (isLoading ? '#94a3b8' : colorPrincipal) : '#cbd5e1',
                            boxShadow: pedido.items.length > 0 && !isLoading ? `0 15px 30px -10px ${colorPrincipal}50` : 'none'
                        }}
                    >
                        {isLoading ? "Procesando..." : "Confirmar Pedido"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default function AgregarPedido({ onUpdate }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="w-full">
            <button
                onClick={() => setIsOpen(true)}
                className="w-full h-14 rounded-2xl text-white font-black uppercase text-[10px] tracking-[0.25em] transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 group"
                style={{
                    backgroundColor: "#9333ea",
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#6d28d9"}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#9333ea"}
            >
                <span className="text-lg group-hover:rotate-90 transition-transform duration-300">+</span>
                Nuevo Pedido
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-[99999] flex items-center justify-center p-0 md:p-6 bg-slate-900/40 backdrop-blur-xl animate-in fade-in duration-300">
                    <div className="bg-white w-full h-full md:h-auto md:max-h-[95vh] md:max-w-6xl md:rounded-[3.5rem] p-6 md:p-12 relative flex flex-col shadow-2xl animate-in zoom-in-95 duration-300 overflow-hidden">
                        <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 p-3 text-slate-300 hover:text-slate-900 transition-colors z-50">
                            <XMarkIcon className="w-8 h-8 stroke-2" />
                        </button>

                        <div className="mb-8">
                            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-2">
                                Gestión de <span style={{ color: "#7c3aed" }}>Compra</span>
                            </h2>
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-1 bg-slate-100 rounded-full" />
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Suministros & Almacén</span>
                            </div>
                        </div>

                        <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
                            <VentanaRegistroPedido closeModal={() => setIsOpen(false)} onUpdate={onUpdate} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}