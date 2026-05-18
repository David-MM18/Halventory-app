import React from "react";
import './Referencias.css';

export const Referencia = () => {
    return (
        <div>
            <div className="input-wrapper">
                <h2>Referencia</h2>
                <input type="text" placeholder="N° Referencia..." className="animated-input" />
            </div>
        </div>
    );
}

export default Referencia;