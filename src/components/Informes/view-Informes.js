import React from "react";
import './css/styleView-Informes.css';
import MenuApp from "../Menu/Menu";
import { 
  BarChart3, 
  Package, 
  AlertTriangle, 
  Clock, 
  TrendingUp, 
  DollarSign, 
  Zap, 
  MapPin,
  FileText
} from 'lucide-react';


// --- Definición de Informes Clave ---

// Informes de Gestión de Inventario
const inventoryReports = [
  {
    name: "Niveles de Stock Críticos",
    description: "Lista de productos bajo el stock mínimo de seguridad.",
    icon: AlertTriangle,
    color: "bg-red-500 hover:bg-red-600",
  },
  {
    name: "Valoración del Inventario",
    description: "Costo total de todo el inventario actual (FIFO/LIFO/Promedio).",
    icon: DollarSign,
    color: "bg-green-500 hover:bg-green-600",
  },
  {
    name: "Rotación de Inventario (ITO)",
    description: "Mide la frecuencia con la que se vende o usa el inventario.",
    icon: Clock,
    color: "bg-yellow-500 hover:bg-yellow-600",
  },
  {
    name: "Precisión del Inventario (PI)",
    description: "Compara el inventario físico con los registros del sistema.",
    icon: Package,
    color: "bg-sky-500 hover:bg-sky-600",
  },
];

// Informes de Análisis de Rendimiento
const performanceReports = [
  {
    name: "Análisis ABC/Pareto",
    description: "Clasificación de productos por su valor (A: Alto, B: Medio, C: Bajo).",
    icon: BarChart3,
    color: "bg-indigo-500 hover:bg-indigo-600",
  },
  {
    name: "Tasa de Cumplimiento de Pedidos",
    description: "Porcentaje de pedidos entregados a tiempo y completos.",
    icon: TrendingUp,
    color: "bg-purple-500 hover:bg-purple-600",
  },
  {
    name: "Tiempo de Ciclo de Pedido (OCT)",
    description: "Tiempo promedio desde la orden hasta la entrega al cliente.",
    icon: Zap,
    color: "bg-orange-500 hover:bg-orange-600",
  },
  {
    name: "Rendimiento de Ubicaciones",
    description: "Muestra la eficiencia de recogida (picking) por zona de almacén.",
    icon: MapPin,
    color: "bg-teal-500 hover:bg-teal-600",
  },
];

/**
 * Componente Tarjeta de Botón de Informe
 */
const ReportButton = ({ name, description, icon: Icon, color }) => {
  // Simula la acción de abrir el informe (en una app real, esto llamaría a una ruta o modal)
  const handleClick = () => {
    console.log(`Abriendo informe: ${name}`);
    alert(`Cargando el informe: "${name}". En una aplicación real, se navegaría a la vista del informe o se abriría un modal.`);
  };

  return (
    <div 
      onClick={handleClick}
      className={`relative p-6 rounded-xl shadow-lg transition duration-300 ease-in-out cursor-pointer group 
                  transform hover:-translate-y-1 hover:shadow-2xl border-2 border-gray-100 bg-white`}
    >
      {/* Icono Principal y Círculo de Color */}
      <div className={`w-12 h-12 ${color} rounded-full flex items-center justify-center mb-4 shadow-md group-hover:scale-105 transition-transform`}>
        <Icon className="w-6 h-6 text-white" />
      </div>

      <h3 className="text-lg font-semibold text-gray-800 mb-1 group-hover:text-indigo-600 transition-colors">{name}</h3>
      <p className="text-sm text-gray-500">{description}</p>
      
      {/* Botón de Acción (Opcional, para mejor UX) */}
      <div className="mt-3">
        <span className="text-indigo-600 text-sm font-medium flex items-center">
          Ver Informe
          <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </span>
      </div>
    </div>
  );
};

/**
 * Componente Principal del Dashboard de Informes
 */
const Informes = () => {
  return (
        <MenuApp>
        {/* Encabezado General del Dashboard */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2 flex items-center justify-center">
            <FileText className="w-8 h-8 mr-3 text-indigo-600" />
            Panel de Informes Clave
          </h1>
          <p className="text-xl text-gray-500">
            Inventario y Análisis de Rendimiento
          </p>
          
        </header>

        {/* Sección 1: Gestión de Inventario */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-indigo-100 pb-2 flex items-center">
            <Package className="w-6 h-6 mr-2 text-indigo-500" />
            Informes de Gestión de Inventario
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {inventoryReports.map((report) => (
              <ReportButton key={report.name} {...report} />
            ))}
          </div>
        </section>

        {/* Sección 2: Análisis de Rendimiento Operacional */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-indigo-100 pb-2 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-indigo-500" />
            Informes de Rendimiento y Eficiencia
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceReports.map((report) => (
              <ReportButton key={report.name} {...report} />
            ))}
          </div>
        </section>

      </MenuApp>
  );
};

export default Informes;
