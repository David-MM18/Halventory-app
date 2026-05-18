import React from 'react';
import { ChevronDown } from 'lucide-react';

const CustomSelect = ({ label, value, onChange, options, placeholder, name }) => {
    return (
        <div className="relative group w-full">
            {label && (
                <label className="text-[9px] font-black text-gray-400 uppercase ml-3 mb-1 block tracking-widest">
                    {label}
                </label>
            )}
            <div className="relative">
                <select
                    value={value}
                    onChange={onChange}
                    name={name}
                    className="w-full p-3.5 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-purple-200 outline-none font-bold text-[10px] appearance-none cursor-pointer pr-10 transition-all text-gray-700"
                >
                    {placeholder && <option value="">{placeholder}</option>}
                    {options.map((opt) => (
                        <option key={opt.id || opt.value} value={opt.id || opt.value}>
                            {opt.category || opt.label || opt}
                        </option>
                    ))}
                </select>
                
                {/* Flecha personalizada centrada verticalmente */}
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-focus-within:text-purple-600 transition-colors">
                    <ChevronDown size={16} />
                </div>
            </div>
        </div>
    );
};

export default CustomSelect;