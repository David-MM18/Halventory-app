import { Card, CardVentas, GastosCategoria, CardNormal } from '../Card/Card';
import { calculateGrowthRate, calculateAnnualSales, calculateTotalSales } from '../../Funtion/SaleMonth';
import {MenuApp, Table} from '../imports.js';
import { StepsChart } from '../Chart/LineChart';
import './Dashboard.css';



const Dashboard = () => {
    // Los datos que pasarás a las gráficas y tarjetas.
    // En una aplicación real, estos datos vendrían de una API o del estado global.

    const salesData2 = [
        { date: '2025-01-05', sales: 120 },
        { date: '2025-12-28', sales: 300 },
        { date: '2026-01-10', sales: 320 },
        { date: '2026-12-15', sales: 380 },
        { date: '2027-01-05', sales: 410 },
        { date: '2027-12-20', sales: 450 },
    ];

    // Definición de las columnas de la tabla
    const columnsConfig = [
        {
            field: 'mes', 
            header: 'Mes',
        },
        {
            field: 'ventas', 
            header: 'Ventas Totales',
            render: (row) => (
                <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        row.ventas > 1500 
                            ? 'bg-green-100 text-green-800' // Condición ajustada para ser lógica
                            : 'bg-red-100 text-red-800'
                    }`}
                >
                    {`$${row.ventas.toFixed(2)}`}
                </span>
            ),
        },
    ];
    const salesData = [
        { mes: 'Ene', ventas: 2755.50 },
        { mes: 'Feb', ventas: 510.00 },
        { mes: 'Mar', ventas: 135.00 },
        { mes: 'Abr', ventas: 1430.00 },
        { mes: 'May', ventas: 3200.00 }
    ];

    const salesData3 = [
        { date: '2025-09-15T10:00:00Z', sales: 120 },
        { date: '2025-09-15T10:00:00Z', sales: 300 },
        { date: '2025-09-15T10:00:00Z', sales: 320 },
        { date: '2025-09-15T10:00:00Z', sales: 380 },
        { date: '2025-09-15T10:00:00Z', sales: 410 },
        { date: '2025-09-15T10:00:00Z', sales: 450 },
        { date: '2025-09-15T10:00:00Z', sales: 50 },
        { date: '2025-09-16T11:30:00Z', sales: 75 }, // Esta es la venta de hoy
        { date: '2025-09-16T15:00:00Z', sales: 90 }, // Esta es la venta de hoy
        { date: '2025-09-24T09:00:00Z', sales: 120 },
    ];

    const totalSales = calculateTotalSales(salesData3);

    const datos = calculateAnnualSales(salesData2, 2026, 2027);
    const growthRate = calculateGrowthRate(datos);

    
    /*const expensesData = [
        { id: 'C', label: 'Comida', value: 300, color: '#f7931e' },
        { id: 'T', label: 'Transporte', value: 150, color: '#43b02a' },
        { id: 'H', label: 'Hogar', value: 200, color: '#005a9c' },
        { id: 'O', label: 'Ocio', value: 100, color: '#b52c6f' },
    ];*/



    
    return (
        <div className='container-principal'>
            
            <div className="dashboard-container">
                <div className='superior-header'>
                    
                </div>
                {/* Mueve la sección de Tarjetas de Resumen al inicio */}
                <div className="dashboard-summary">
                    <StepsChart />

                    <CardVentas title="Ganancias totales" value={`$${totalSales}`} />
                    <GastosCategoria title="Usuarios Activos" value="2.5M" />

                    <div className="dashboard-summary">
                        <Card title="Tasa de Crecimiento" value={`${growthRate}%`} />
                        <CardNormal title="Categoria mas vendida" value={`Tecnologia`} />
                        <CardNormal title="Categoria por agotarse" value={`Comestibles`} />
                        <Card title="Ganancias totales" value={`${totalSales}$`} />
                    </div>

                </div>

                {/* Sección de Tablas */}
                <div className="dashboard-table">
                    <Table data={salesData} columns={columnsConfig} />
                </div>
            </div>
        </div>
    );
};

const DashboardView = () => {
  return (
    <div>
      <MenuApp>
        <div className="container-dashboard">
          <Dashboard />
        </div>
      </MenuApp>
    </div>
  );
}

export default DashboardView;