import React from "react";
import { useLocation } from 'react-router-dom';
import "./css/Pago.css";
import MenuApp from "../Menu/Menu";
import { useNavigate } from 'react-router-dom';
import { GoArrowRight, GoArrowLeft } from 'react-icons/go';
import { BsFill1CircleFill, BsFill2CircleFill, BsFill3CircleFill, BsDot } from 'react-icons/bs';
import MetodoPago from "./MetodoPago/MetodoPago";
import { Referencia } from "./MetodoPago/Referencias";

export const PagoVentas = () => {

    const location = useLocation();

    // Puedes definir las rutas de cada paso aquí para mayor claridad
    const paso1Path = '/acciones/venta';
    const paso2Path = '/acciones/pago';
    const paso3Path = '/ventas/Finalizado';

    const navigate = useNavigate();

    const handleButtonClick = () => {
        // 2. Realiza tu acción aquí
        alert('Realizando una acción... ¡Los datos han sido guardados!');

        // 3. Redirecciona a otra ruta después de la acción
        navigate('/acciones/pago');
    };

    const handleButtonClick2 = () => {
        // 2. Realiza tu acción aquí
        alert('Realizando una acción... ¡Los datos han sido guardados!');

        // 3. Redirecciona a otra ruta después de la acción
        navigate('/acciones/venta');
    };

    return (

        <div>

            <div className="Inicio-principal">
                <MenuApp>
                    <div className="container-inicio">
                        <div className="marca-steps">
                            <div className={location.pathname === paso1Path ? "active-step" : ""}>
                                <BsDot />
                                <BsFill1CircleFill size={12} />
                                <BsDot />
                            </div>

                            <div className={location.pathname === paso2Path ? "active-step" : ""}>
                                <BsDot />
                                <BsDot />
                                <BsFill2CircleFill size={12} />
                            </div>

                            <div className={location.pathname === paso3Path ? "active-step" : ""}>
                                <BsDot />
                                <BsDot />
                                <BsFill3CircleFill size={12} />
                                <BsDot />
                            </div>
                        </div>
                        <div className="Inicio-group">
                            {/*contenedor para mostrar el cliente*/}
                            <div className="container-cliente">
                                <h3 className="h3-alt">Cliente: Miguel Monsalve</h3>

                                <p className="p-alt">C.I: 30604186 <br></br>
                                    Telf: 0412-8252645</p>
                            </div>

                            {/* Contenedor para mostar la lista de productos asignados*/}
                            <div className="container-lista">

                            </div>

                            <div className="container-sub-Total">

                            </div>

                        </div>

                        {/* contenedor para la busqueda de productos y visulizar y agregar el producto */}

                        <div className="Inicio-group justificar-conten">

                            {/* Visualizador de los productos */}
                            <div className="container-Productos-Visual">
                                <MetodoPago />
                                <Referencia />
                            </div>
                            <div className="Inicio-group2">


                                <div className="container-iva">

                                </div>

                                <div className="container-Total">

                                </div>

                                <button onClick={handleButtonClick2} className="btn-alt-2"> <GoArrowLeft size={20} />Atras</button>
                                <button onClick={handleButtonClick} className="btn-alt-2"> Finalizar <GoArrowRight size={20} /></button>
                            </div>
                        </div>

                    </div>
                </MenuApp>
            </div>
        </div>

    );
};

export default PagoVentas;