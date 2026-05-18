/**
 * ARCHIVO AGRUPADOR (BARREL FILE)
 * Este archivo centraliza la importación y re-exportación de librerías externas
 * y módulos internos para limpiar los archivos principales como 'app.js'.
 *
 * NOTA: Para que las librerías externas (como 'axios' o 'lodash') funcionen,
 * deben estar previamente instaladas con npm (p. ej., npm install axios lodash).
 */

// 2. Re-exportación de módulos internos (como nuestro archivo utils.js)
// Usamos './utils' porque está en la misma carpeta o ruta relativa.

// Ahora, en cualquier archivo que necesite estas herramientas, solo se importa desde aquí.
export { default as Setting } from './Options/Settings/Setting';
export { default as MenuApp } from './Menu/Menu';
export { default as InicioVentas } from './VentasView/Inicio';
export { default as PagoVentas } from './VentasView/Pago';
export { default as EdicionVentas } from './EditarVenta/Inicio';
export { default as ViewDB } from './Options/DB-setting-view-page/view-DB.js';
export { VisualProvee } from './Proveedores/visualPr';
export { default as VisualInventario } from './Inventario/view-Inventario.js';
export { default as Apariencia } from './Options/Apariencia/view_Apariencia.js';
export { default as Informes } from './Informes/view-Informes.js';
export { default as Register } from './Register/Register';
export { default as DashboardView } from './Dashboard/Dashboard.js';
export { default as Table } from './Table/Table.js';
export { calculateGrowthRate, calculateAnnualSales, calculateTotalSales } from '../Funtion/SaleMonth';
export { default as axios } from 'axios';
export { Card, CardVentas, GastosCategoria, CardNormal } from './Card/Card';
export { default as Login } from './Login/Login.jsx';
export { default as Validación } from './Licencias/ActivationApp.jsx';
