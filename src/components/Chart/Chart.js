import './css/Chart.css';
import React from 'react';
import { ResponsiveBar } from '@nivo/bar';

const CleanBarChart = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 300, marginTop: '-5%' }}>
      <ResponsiveBar
         data={data}
        keys={['Ventas']}
        indexBy="mes"
        margin={{ top: 30, right: 30, bottom: 60, left: 60 }}
        padding={0.3}
        layout='vertical'
        valueScale={{ type: 'linear' }}
        indexScale={{ type: 'band', round: true }}
        colors={{ scheme: 'purple_blue' }} // <-- Se usó un esquema de color predefinido para consistencia
        borderColor={{ from: 'color', modifiers: [['darker', 1.6]] }}
        cornerRadius={8}
        defs={[
          {
            id: 'gradientA',
            type: 'linearGradient',
            colors: [
              { offset: 0, color: '#4a148c' }, // Morado
              { offset: 100, color: '#1a237e' }, // Azul oscuro
            ],
          },
        ]}
        fill={[
          {
            match: { id: 'Ventas' },
            id: 'gradientA',
          },
        ]}
        axisTop={null}
        axisRight={null}
        axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: 'Mes',
          legendPosition: 'middle',
          legendOffset: 46,
        }}
        axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: 'Ventas ($)',
          legendPosition: 'middle',
          legendOffset: -40,
        }}
        enableGridY={true}
        enableLabel={false}
        isInteractive={true}
        animate={true}
        motionConfig="wobbly"
      />
    </div>
  );
};

export default CleanBarChart;