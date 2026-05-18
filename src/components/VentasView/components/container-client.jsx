import React, { useState, useCallback, useEffect } from "react";
import axios from 'axios'; 
import { GoSync, GoSearch, GoArrowLeft, GoPlus, GoX, GoCheck } from 'react-icons/go';
import "./css/container-client.css";

const API_URL = 'http://127.0.0.1:8000/api-client/'; 
const CLIENT_ENDPOINT = `${API_URL}gestion/clientes/`; 
const TYPES_ENDPOINT = `${API_URL}gestion/tipos/`; 

const ClientContainer = ({ onClientSelect }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClient, setSelectedClient] = useState(null); 
    const [searchResults, setSearchResults] = useState([]); 
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [clientTypes, setClientTypes] = useState([]); 
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const [newClient, setNewClient] = useState({
        id: '', name: '', phone: '', address: '', id_client_type: '' 
    });

    useEffect(() => {
        const fetchTypes = async () => {
            try {
                const response = await axios.get(TYPES_ENDPOINT);
                setClientTypes(response.data);
                // Evita el error "id_client_type may not be null" seleccionando el primero por defecto
                if (response.data.length > 0) {
                    setNewClient(prev => ({ ...prev, id_client_type: response.data[0].id }));
                }
            } catch (err) { console.error("Error cargando tipos:", err); }
        };
        fetchTypes();
    }, []);

    const performSearch = useCallback(async (term) => {
        const query = term.trim();
        if (query.length < 3) {
            setSearchResults([]);
            setHasSearched(false);
            return;
        }

        setIsLoading(true);
        try {
            const response = await axios.get(CLIENT_ENDPOINT, { params: { search: query } });
            
            // Filtro por secuencia exacta para evitar resultados erróneos
            const sequenceMatch = response.data.filter(client => 
                client.id.toString().includes(query) || 
                client.name.toLowerCase().includes(query.toLowerCase())
            );

            setSearchResults(sequenceMatch);
            setHasSearched(sequenceMatch.length === 0);
        } catch (err) {
            setHasSearched(true);
        } finally {
            setIsLoading(false);
        }
    }, []); 

    useEffect(() => {
        const handler = setTimeout(() => {
            if (!selectedClient) performSearch(searchTerm);
        }, 300); 
        return () => clearTimeout(handler); 
    }, [searchTerm, performSearch, selectedClient]);

    const handleSelectClient = (client) => {
        setSelectedClient(client);
        setSearchResults([]); 
        setSearchTerm(''); 
        setHasSearched(false);
        if (onClientSelect) onClientSelect(client);
    };

    const handleOpenModal = () => {
        setNewClient(prev => ({
            ...prev,
            id: !isNaN(searchTerm.trim()) ? searchTerm.trim() : '',
            name: '',
            phone: '',
            address: ''
        }));
        setIsModalOpen(true);
    };

    const handleSubmitClient = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const response = await axios.post(CLIENT_ENDPOINT, newClient);
            handleSelectClient(response.data);
            setIsModalOpen(false);
        } catch (err) {
            alert("Error al registrar: " + JSON.stringify(err.response?.data));
        } finally {
            setIsSaving(false);
        }
    };

    const renderClientContent = () => {
        if (selectedClient) {
            return (
                <div className="container-cliente is-selected">
                    <button className="btn-alt-1" onClick={() => setSelectedClient(null)}>
                        <GoSync size={20} />
                    </button>
                    <h3 className="h3-alt">Cliente: {selectedClient.name}</h3>
                    <p className="p-alt">C.I: {selectedClient.id} | Telf: {selectedClient.phone}</p>
                </div>
            );
        }
        
        return (
            <div className={`container-cliente no-selected`}>
                <div className="container-search-cliente">
                    <input 
                        type="text" className="input-search-cliente" 
                        placeholder="Buscar por nombre o ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <GoSearch size={20} color="#6B47C3" />
                </div>

                {searchResults.length > 0 && (
                    <div className="mt-4 w-full">
                        {searchResults.map((c) => (
                            <div 
                                key={c.id} 
                                className="bordes-style-resultados"
                                onClick={() => handleSelectClient(c)}
                            >
                                <span>{c.name}</span>
                                <GoArrowLeft className="text-purple-600 rotate-180" size={20} />
                            </div>
                        ))}
                    </div>
                )}

                {hasSearched && (
                    <div className="mt-4 flex flex-col items-center">
                        <p className="text-xs text-gray-400">Sin coincidencias exactas.</p>
                        <button className="btn-register-client" onClick={handleOpenModal}>
                            <GoPlus size={16} /> Registrar Cliente
                        </button>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="Inicio-group-col"> 
            {renderClientContent()}

            {isModalOpen && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="relative bg-white w-full max-w-md rounded-[2rem] shadow-2xl p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-gray-800">Nuevo Registro</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500">
                                <GoX size={24}/>
                            </button>
                        </div>

                        <form onSubmit={handleSubmitClient} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="ID" required className="w-full px-4 py-3 border rounded-xl"
                                    value={newClient.id} onChange={(e) => setNewClient({...newClient, id: e.target.value})} />
                                <input type="text" placeholder="Teléfono" required className="w-full px-4 py-3 border rounded-xl"
                                    value={newClient.phone} onChange={(e) => setNewClient({...newClient, phone: e.target.value})} />
                            </div>
                            <input type="text" placeholder="Nombre completo" required className="w-full px-4 py-3 border rounded-xl"
                                value={newClient.name} onChange={(e) => setNewClient({...newClient, name: e.target.value})} />
                            <input type="text" placeholder="Dirección" required className="w-full px-4 py-3 border rounded-xl"
                                value={newClient.address} onChange={(e) => setNewClient({...newClient, address: e.target.value})} />
                            <select 
                                required className="w-full px-4 py-3 border rounded-xl"
                                value={newClient.id_client_type}
                                onChange={(e) => setNewClient({...newClient, id_client_type: e.target.value})}
                            >
                                {clientTypes.map(t => (
                                    <option key={t.id} value={t.id}>{t.name || t.nombre}</option>
                                ))}
                            </select>
                            <button type="submit" disabled={isSaving} className="w-full bg-[#6B47C3] text-white py-4 rounded-xl font-bold">
                                {isSaving ? "Guardando..." : "Finalizar Registro"}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClientContainer;