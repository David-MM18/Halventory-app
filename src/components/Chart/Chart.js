import './css/Chart.css';
import React from 'react';
import { useState, useEffect } from 'react';
import { ResponsiveBar } from '@nivo/bar';
import { calculateYearlyPerformance } from '../../Funtion/SaleMonth';


const chartTheme = {
  axis: {
            ticks: {
                text: {
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: 10,
                    fill: '#ffffffff'
                },
            },
            legend: {
                text: {
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: 14,
                    fontWeight: 600,
                    fill: '#ffffffff'
                },
            },
        },
        legends: {
            text: {
                fontFamily: 'Poppins, sans-serif',
                fontSize: 12,
                fill: '#ffffffff'
            },
        },
        labels: {
            text: {
                fontFamily: 'Poppins, sans-serif',
                fontSize: 14,
                fontWeight: 600
            },
        },
        tooltip: {
            container: {
                fontFamily: 'Poppins, sans-serif',
                fontSize: 12,
            },
        },
};

const CleanBarChart = ({ data }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    // 1. Calcular el rendimiento anual con nuestra función
    const performanceResults = calculateYearlyPerformance(data);

    // 2. Formatear los datos para que Nivo los pueda leer
    // Nivo necesita un formato como: [{ "year": "2026", "performance": 0.2667 }]
    const formattedData = performanceResults.map(result => ({
      year: result.year,
      performance: result.performance * 100, // Convertir a porcentaje
    }));

    setChartData(formattedData);
  }, [data]);

  if (chartData.length === 0) {
    return <div>No hay suficientes datos para calcular el rendimiento anual.</div>;
  }
  return (
    <div style={{ width: '120%', height: 350, position: 'relative', left: '-12%' }}>
      <ResponsiveBar
        data={chartData}
        keys={['performance']}
        indexBy="year"
        layout="vertical"

        margin={{ top: 30, right: 30, bottom: 60, left: 80 }}
        theme={chartTheme}
        padding={0.3}
        valueScale={{ type: 'linear' }}
        indexScale={{ type: 'band', round: true }}
        colors={{ scheme: 'category10' }}
        borderColor={{ from: 'color', modifiers: [['darker', 1.6]] }}
        cornerRadius={8}
        axisTop={null}
        axisRight={null}

        axisBottom={{
          tickSize: 5,
          tickPadding: 0,
          tickRotation: 0,
          legend: 'Año',
          legendPosition: 'start',
          legendOffset: 15,
        }}
        axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: 'Rendimiento (%)',
          legendPosition: 'middle',
          legendOffset: -40,
        }}
        enableGridY={true}
        enableLabel={false} // <-- ¡Esta es la clave para ocultar la etiqueta en la barra!
        isInteractive={true} // <-- Asegúrate de que esto esté en 'true'
        animate={true}
        motionConfig="wobbly"
        tooltip={({ data, index, value }) => ( // <-- Aquí se personaliza el tooltip
          <div style={{
            background: 'white',
            width: '100%',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
            padding: '10px',
            borderRadius: '5px',
            backgroundColor: '#f0f0f02c',
            border: '1px solid #ccc',
            color: '#ffffffff',
            backdropFilter: 'blur(5px)',
            fontWeight: 'bold',
          }}>
            {data.year}: {value.toFixed(2)}%
          </div>
        )}
      />
    </div>
  );
};

export default CleanBarChart;