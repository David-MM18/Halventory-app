import './App.css';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import {
  InicioVentas, PagoVentas, EdicionVentas, ViewDB, VisualProvee,
  VisualInventario, Apariencia, Informes, Register, DashboardView, Login, Validación
} from './components/imports.js';
import ClientContainer from './components/VentasView/components/container-client.jsx';

const Global = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/Register" element={<Register />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/" element={<Validación />} />
          <Route path='/acciones/venta' element={<InicioVentas />} />
          <Route path='/acciones/pago' element={<PagoVentas />} />
          <Route path='/acciones/editar-venta' element={<EdicionVentas />} />
          <Route path='/acciones/proveedores' element={<VisualProvee />} />
          <Route path='/acciones/inventario' element={<VisualInventario />} />
          <Route path='/opciones/apariencia' element={<Apariencia />} />
          <Route path='/opciones/configDB' element={<ViewDB />} />
          <Route path='/opciones/preferencias' />
          <Route path='/consulta/informes' element={<Informes />} />
          <Route path='/consulta/clientes' />
          <Route path='/consulta/pagos' />
          <Route path='/consulta/actvidad' />
          <Route path="/dashboard" element={<DashboardView />} />
          <Route path="/prueba" element={< ClientContainer/>} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default Global;
