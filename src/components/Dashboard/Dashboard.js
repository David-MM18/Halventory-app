import { Card } from '../Card/Card';
import CleanBarChart from '../Chart/Chart';
import CleanDonutChart from '../Chart/ChartPortion';
import Table from '../Table/Table';
import { calculateGrowthRate, calculateAnnualSales, calculateTotalSales } from '../../Funtion/SaleMonth';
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
        { date: '2025-09-17T09:00:00Z', sales: 120 },
    ];

    const totalSales = calculateTotalSales(salesData3);

    const datos = calculateAnnualSales(salesData2, 2026, 2027);
    const growthRate = calculateGrowthRate(datos);

    const salesData = [
        { mes: 'Ene', Ventas: 2755.50 },
        { mes: 'Feb', Ventas: 510.00 },
        { mes: 'Mar', Ventas: 135.00 },
        { mes: 'Abr', Ventas: 1430.00 },
        { mes: 'May', Ventas: 3200.00 }
    ];
    const expensesData = [
        { id: 'C', label: 'Comida', value: 300, color: '#f7931e' },
        { id: 'T', label: 'Transporte', value: 150, color: '#43b02a' },
        { id: 'H', label: 'Hogar', value: 200, color: '#005a9c' },
        { id: 'O', label: 'Ocio', value: 100, color: '#b52c6f' },
    ];



    // Definición de las columnas de la tabla
    const salesColumns = [
        { field: 'month', header: 'Mes' },
        { field: 'total_sales', header: 'Ventas Totales' }
    ];

    return (
        <div className='container-principal'>
            <div className="dashboard-container">

                {/* Mueve la sección de Tarjetas de Resumen al inicio */}
                <div className="dashboard-summary">
                    <Card title="Ganancias totales" value={`$${totalSales}`} />
                    <Card title="Usuarios Activos" value="2.5M" />
                    <Card title="Tasa de Crecimiento" value={`${growthRate}%`} />
                </div>

                {/* Sección Única de Gráficas */}
                <div className="dashboard-charts">
                    <div className="chart-item">
                        <h2 className="chart-title">Rendimiento Anual</h2>
                        <CleanBarChart data={salesData2} />
                    </div>
                    <div className="chart-item">
                        <h2 className="chart-title">Gastos por Categoría</h2>
                        <CleanDonutChart data={expensesData} />
                    </div>
                    <div className="chart-item">
                        <h2 className="chart-title">Ventas Diarias</h2>
                        <CleanBarChart data={salesData3} />
                    </div>
                </div>

                {/* Sección de Tablas */}
                <div className="dashboard-table">
                    <Table data={salesData} columns={salesColumns} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;