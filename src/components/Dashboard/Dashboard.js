import React from 'react';
import Card from '../Card/Card';
import CleanBarChart from '../Chart/Chart';
import CleanDonutChart from '../Chart/ChartPortion';
import Table from '../Table/Table';
import './Dashboard.css';

const Dashboard = () => {
    // Los datos que pasarás a las gráficas y tarjetas.
    // En una aplicación real, estos datos vendrían de una API o del estado global.
    
    const salesData = [
    { mes: 'Ene', Ventas: 2755.50 },
    { mes: 'Feb', Ventas: 510.00 },
    { mes: 'Mar', Ventas: 135.00 },
    { mes: 'Abr', Ventas: 1430.00 },
    { mes: 'May', Ventas: 3200.00 }
  ];
    const expensesData = [
    { id: 'Comida', label: 'Comida', value: 300, color: '#f7931e' },
    { id: 'Transporte', label: 'Transporte', value: 150, color: '#43b02a' },
    { id: 'Hogar', label: 'Hogar', value: 200, color: '#005a9c' },
    { id: 'Ocio', label: 'Ocio', value: 100, color: '#b52c6f' },
  ];

    // Definición de las columnas de la tabla
    const salesColumns = [
        { field: 'month', header: 'Mes' },
        { field: 'total_sales', header: 'Ventas Totales' }
    ];

    return (
        <div className='container-principal'>
            <div className="dashboard-container">
                <h1 className="dashboard-title">Panel de Control</h1>

                {/* Sección de Tarjetas de Resumen */}
                <div className="dashboard-summary">
                    <Card title="Ventas Totales" value="$5,000" />
                    <Card title="Usuarios Activos" value="2.5M" />
                    <Card title="Tasa de Crecimiento" value="+15%" />
                </div>

                {/* Sección de Gráficas */}
                <div className="dashboard-charts">
                    {/* Aquí pasas los datos a tus componentes de gráfica */}
                    <div className="chart-item">
                        <h2 className="chart-title">Ventas por Mes</h2>
                        <CleanBarChart data={salesData} />
                    </div>
                    <div className="chart-item">
                        <h2 className="chart-title">Usuarios por Mes</h2>
                        <CleanDonutChart data={expensesData}/>
                    </div>
                </div>

                {/* Sección de Tablas o más Gráficas */}
                <div className="dashboard-table">
                    <Table data={salesData} columns={salesColumns}/>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;