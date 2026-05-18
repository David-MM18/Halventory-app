import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import "./css/Inicio.css";
import MenuApp from "../Menu/Menu";
import ClientContainer from "./components/container-client";
import { GoSearch, GoArrowRight, GoTrash } from 'react-icons/go';
import { BsFill1CircleFill, BsFill2CircleFill, BsFill3CircleFill, BsDot } from 'react-icons/bs';

export const InicioVentas = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // --- ESTADOS ---
    const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
    const [busquedaProducto, setBusquedaProducto] = useState("");
    const [productosEncontrados, setProductosEncontrados] = useState([]);
    const [carrito, setCarrito] = useState([]);

    // --- RUTAS PASOS ---
    const paso1Path = '/acciones/venta';
    const paso2Path = '/ventas/paso2';
    const paso3Path = '/ventas/paso3';

    // --- LÓGICA DE PRODUCTOS ---
    
    // Buscar productos mientras escribes
    useEffect(() => {
        const buscarProd = async () => {
            if (busquedaProducto.length < 2) {
                setProductosEncontrados([]);
                return;
            }
            try {
                const res = await axios.get(`http://127.0.0.1:8000/lista/productos/lista/`, {
                    params: { search: busquedaProducto }
                });
                setProductosEncontrados(res.data);
            } catch (err) { console.error(err); }
        };
        const timer = setTimeout(buscarProd, 300);
        return () => clearTimeout(timer);
    }, [busquedaProducto]);

    const agregarAlCarrito = (prod) => {
        if (prod.stock <= 0) return alert("Producto sin stock");
        
        const existe = carrito.find(item => item.id === prod.id);
        if (existe) {
            setCarrito(carrito.map(item => 
                item.id === prod.id ? { ...item, cantidad: item.cantidad + 1 } : item
            ));
        } else {
            setCarrito([...carrito, { ...prod, cantidad: 1 }]);
        }
        setBusquedaProducto("");
        setProductosEncontrados([]);
    };

    const eliminarDelCarrito = (id) => {
        setCarrito(carrito.filter(item => item.id !== id));
    };

    // --- CÁLCULOS ---
    const subtotal = carrito.reduce((acc, item) => acc + (item.price * item.cantidad), 0);
    const iva = subtotal * 0.16; // Ejemplo 16%
    const total = subtotal + iva;

    // --- ACCIÓN FINAL: REGISTRAR EN DJANGO ---
    const handleFinalizarVenta = async () => {
        if (!clienteSeleccionado) return alert("Por favor selecciona un cliente");
        if (carrito.length === 0) return alert("El carrito está vacío");

        const facturaData = {
            id_client: clienteSeleccionado.id,
            client_phone: clienteSeleccionado.phone,
            total: total,
            payment_method: "Pendiente", // Se puede cambiar en el paso de pago
            payment_reference: "",
            is_payed: false,
            details: carrito.map(item => ({
                id_product: item.id,
                quantity: item.cantidad,
                price_at_sale: item.price
            }))
        };

        try {
            const res = await axios.post('http://127.0.0.1:8000/api-client/invoices/crear/', facturaData);
            alert('¡Venta registrada con éxito!');
            navigate('/acciones/pago', { state: { facturaId: res.data.data.id } });
        } catch (err) {
            alert('Error: ' + JSON.stringify(err.response?.data));
        }
    };

    return (
        <MenuApp>
            <div className="Inicio-principal">
                <div className="container-inicio">
                    {/* STEPS INDICATOR */}
                    <div className="marca-steps">
                        <div className={location.pathname === paso1Path ? "active-step" : ""}>
                            <BsDot /><BsFill1CircleFill size={12} /><BsDot />
                        </div>
                        <div className={location.pathname === paso2Path ? "active-step" : ""}>
                            <BsDot /><BsDot /><BsFill2CircleFill size={12} />
                        </div>
                        <div className={location.pathname === paso3Path ? "active-step" : ""}>
                            <BsDot /><BsDot /><BsFill3CircleFill size={12} /><BsDot />
                        </div>
                    </div>

                    <div className="Inicio-group">
                        <div className="Inicio-group-col">
                            {/* Pasamos la función para capturar al cliente */}
                            <ClientContainer onClientSelect={(cliente) => setClienteSeleccionado(cliente)} />
                        </div>

                        {/* LISTA DE PRODUCTOS SELECCIONADOS */}
                        <div className="container-lista">
                            {carrito.map(item => (
                                <div key={item.id} className="item-carrito">
                                    <span>{item.product} (x{item.cantidad})</span>
                                    <span>${(item.price * item.cantidad).toFixed(2)}</span>
                                    <GoTrash onClick={() => eliminarDelCarrito(item.id)} className="cursor-pointer text-red-500" />
                                </div>
                            ))}
                        </div>

                        <div className="container-sub-Total">
                            <p>Subtotal: ${subtotal.toFixed(2)}</p>
                        </div>
                    </div>

                    <div className="Inicio-group justificar-conten">
                        {/* BUSCADOR DE PRODUCTOS */}
                        <div className="container-Productos-Busqueda">
                            <div className="contenedorbusqueda">
                                <GoSearch size={20} color="#6B47C3" />
                                <input 
                                    type="text" 
                                    className="Inicio-input-busqueda" 
                                    placeholder="Buscar un producto..."
                                    value={busquedaProducto}
                                    onChange={(e) => setBusquedaProducto(e.target.value)}
                                />
                            </div>
                            {/* Resultados flotantes de productos */}
                            {productosEncontrados.length > 0 && (
                                <div className="resultados-productos">
                                    {productosEncontrados.map(p => (
                                        <div key={p.id} onClick={() => agregarAlCarrito(p)} className="res-prod-item">
                                            {p.product} - ${p.price} (Stock: {p.stock})
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="container-Productos-Visual">
                            {/* Aquí podrías mostrar la imagen o detalle del último producto agregado */}
                        </div>

                        <div className="Inicio-group2">
                            <div className="container-iva">
                                <p>IVA (16%): ${iva.toFixed(2)}</p>
                            </div>
                            <div className="container-Total">
                                <h3>TOTAL: ${total.toFixed(2)}</h3>
                            </div>
                            <button onClick={handleFinalizarVenta} className="btn-alt-2"> 
                                Continuar <GoArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </MenuApp>
    );
};

export default InicioVentas;