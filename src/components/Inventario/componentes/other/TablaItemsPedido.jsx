import React from "react";
import { TrashIcon } from '@heroicons/react/24/outline';

const TablaItemsPedido = ({ pedido, setPedido, color, colorTexto }) => {
    const updateCantidad = (index, val) => {
        const newItems = [...pedido.items];
        newItems[index].cantidad = parseInt(val) || 0;
        setPedido({...pedido, items: newItems});
    };

    return (
        <div className="flex-grow bg-slate-50/50 border-2 border-slate-100 rounded-[2rem] overflow-hidden flex flex-col p-2">
            <div className="overflow-y-auto px-2 h-full">
                <table className="w-full border-separate border-spacing-y-2">
                    <thead>
                        <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                            <th className="pb-2 pl-4 text-left">Descripción</th>
                            <th className="pb-2 w-24 text-center">Cant.</th>
                            <th className="pb-2 w-28 text-center">Costo Unit.</th>
                            <th className="pb-2 w-12"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {pedido.items.map((item, index) => (
                            <tr key={item.id}>
                                <td className="p-4 bg-white rounded-l-2xl shadow-sm font-bold text-xs uppercase" style={{ color: colorTexto }}>{item.nombre}</td>
                                <td className="p-4 bg-white shadow-sm">
                                    <input type="number" value={item.cantidad} onChange={(e) => updateCantidad(index, e.target.value)}
                                        className="w-full h-9 bg-slate-50 rounded-xl text-center font-black text-sm outline-none"
                                        style={{ border: `1px solid ${color}20`, color: colorTexto }} />
                                </td>
                                <td className="p-4 bg-white shadow-sm">
                                    <div className="flex items-center justify-center font-black text-sm" style={{ color: color }}>${item.costo}</div>
                                </td>
                                <td className="p-4 bg-white rounded-r-2xl shadow-sm text-center">
                                    <button onClick={() => setPedido({...pedido, items: pedido.items.filter((_, i) => i !== index)})}
                                        className="text-slate-300 hover:text-red-500"><TrashIcon className="w-5 h-5" /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TablaItemsPedido;