import React from "react";
import './css/Settings.css';
import MenuApp from '../../Menu/Menu';
import { Link } from 'react-router-dom';
import InteractiveCard from "./components/interactiveCard/InteractiveCard";

const Setting = () => {

  return (
    <div>
      <MenuApp>
        <div className="container-settings">
          <div className="settings-content">
            <h2>Configuración</h2>
            <div className="grid-container">

              <InteractiveCard>
                <label className="etiqueta"><Link className="sin_rayado">Herramientas</Link></label>

              </InteractiveCard>

              <InteractiveCard>
                <label className="etiqueta"> <Link className="sin_rayado">Apariencia</Link></label>
              </InteractiveCard>
            </div>

            <div className="grid-container">
              <InteractiveCard>
                <label className="etiqueta"><Link className="sin_rayado">Configuraciones</Link></label>
              </InteractiveCard>

              <InteractiveCard>
                <label className="etiqueta"><Link className="sin_rayado">Notificaciones</Link></label>

              </InteractiveCard>
            </div>

          </div>
        </div>
      </MenuApp>
    </div>
  );
};

export default Setting;
