import './css/ChartPortion.css';
import React from 'react';
import { ResponsivePie } from '@nivo/pie';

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
        fontSize: 10,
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
      fontSize: 8,
      fontWeight: 600
    },
  },
  tooltip: {
    container: {
      fontFamily: 'Poppins, sans-serif',
      fontSize: 10,
    },
  },
};

const CleanDonutChart = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 350, marginLeft: '5%', marginTop: '5%' }}>
      <ResponsivePie
        data={data}
        indexBy="label"
        value={data.value}
        colors={{ scheme: 'set2' }} // Colores vibrantes y modernos
        theme={chartTheme}
        margin={{ top: 0, right: 60, bottom: 80, left: 60 }}
        innerRadius={0.7} // El agujero del donut, más grande para un aspecto moderno
        padAngle={1.5} // Espacio entre las rebanadas
        cornerRadius={5} // Bordes redondeados
        activeOuterRadiusOffset={8}
        borderWidth={1}
        borderColor={{
          from: 'color',
          modifiers: [
            [
              'darker',
              0.2
            ]
          ]
        }}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor="#fbfbfbff"
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: 'color' }}
        arcLabelsSkipAngle={10}
        arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
        animate={true}
        motionConfig="stiff" // Una animación rápida y limpia
        legends={[
          {
            anchor: 'bottom',
            direction: 'column',
            justify: false,
            translateX: -130,
            translateY: 66,
            itemsSpacing: 10,
            itemWidth: 50,
            itemHeight: 18,
            itemTextColor: '#ffffffff',
            itemDirection: 'left-to-right',
            itemOpacity: 1,
            symbolSize: 18,
            symbolShape: 'circle',
            

          }

        ]}
        tooltip={({ datum }) => (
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
            fontFamily: 'Poppins, sans-serif',
            fontSize: '12px',
          }}>
            <strong>{datum.label}</strong>: {datum.value}
          </div>
        )}
      />
    </div>
  );
};

export default CleanDonutChart;