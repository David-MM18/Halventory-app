import React from 'react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart, Bar, YAxis, CartesianGrid } from 'recharts';
import { PieChart, Pie, Cell } from 'recharts';
import './css/chartline.css';


const expenseData = [
  { name: 'Comida', value: 400 },
  { name: 'Transporte', value: 150 },
  { name: 'Servicios', value: 250 },
  { name: 'Entretenimiento', value: 200 },
];

const COLORS = [
  '#7851D6', // Morado principal
  '#F480AB', // Rosa acento
  '#66BB6A', // Verde progreso
  '#FFA726', // Naranja/Ámbar para diferenciación
];

// Datos de ejemplo para la gráfica de pasos
const data = [
  { name: 'Jan', steps: 4000 },
  { name: 'Feb', steps: 3500 },
  { name: 'Mar', steps: 6000 },
  { name: 'Apr', steps: 9178 }, // El pico principal
  { name: 'May', steps: 7500 },
  { name: 'Jun', steps: 6800 },
  { name: 'Jul', steps: 7200 },
  { name: 'Aug', steps: 8000 },
  { name: 'Sep', steps: 6500 },
  { name: 'Oct', steps: 5000 },
  { name: 'Nov', steps: 4000 },
  { name: 'Dic', steps: 8000 },
];

const salesData = [
  { hour: '9AM', sales: 15 },
  { hour: '10AM', sales: 25 },
  { hour: '11AM', sales: 40 },
  { hour: '12PM', sales: 55 }, // Pico de la mañana
  { hour: '1PM', sales: 30 },
  { hour: '2PM', sales: 50 },
  { hour: '3PM', sales: 70 }, // Pico de la tarde
  { hour: '4PM', sales: 45 },
];


export const StepsChart = () => (

  <div className='principal'>
    <div className='container-title-label'>
      <h2 className='sub-title-label'>Rendimiento Anual :</h2>
    </div>
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
        {/* Definición del degradado (gradiente) para el color de fondo del área. 
        Esto simula el efecto de la imagen.
      */}
        <defs>
          <linearGradient id="colorSteps" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#f4f4f5ff" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#7851D6" stopOpacity={0} />
          </linearGradient>
        </defs>

        {/* Eje X (meses) */}
        <XAxis
          dataKey="name"
          stroke="#FFFFFF"
          tick={{ fill: 'rgba(205, 205, 205, 0.7)', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          // Mostrar solo algunos ticks (Mar, Apr, Jun, etc.)
          interval="preserveStartEnd"
        />

        {/* Tooltip para mostrar datos al pasar el ratón */}
        <Tooltip />

        {/* La línea principal del área */}
        <Area
          type="monotone"
          dataKey="steps"
          stroke="#FFFFFF" // Línea blanca para contraste en el morado
          strokeWidth={3}
          fill="url(#colorSteps)" // Usamos el degradado para el área de color
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

const PINK_ACCENT = '#F480AB';

export const DailySalesChart = () => (
  // El contenedor debe ser pequeño para encajar en el cuadro "My Jogging"
  <ResponsiveContainer width="100%" height={100}>
    <BarChart data={salesData} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
      {/* 🛑 Ocultamos la rejilla para un look más limpio, como en el dashboard */}
      <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />

      {/* 🛑 Eje X: Ocultamos completamente para un diseño minimalista */}
      <XAxis dataKey="hour" hide />

      {/* 🛑 Eje Y: Ocultamos completamente */}
      <YAxis hide />

      {/* Tooltip: Para ver los datos exactos al pasar el ratón */}
      <Tooltip cursor={{ fill: 'rgba(255, 255, 255, 0.2)' }} />

      {/* La Barra de Ventas */}
      <Bar
        dataKey="sales"
        fill={PINK_ACCENT} // Usamos el color rosa de acento
        radius={[5, 5, 0, 0]} // Bordes superiores redondeados
      />
    </BarChart>
  </ResponsiveContainer>
);

const renderTooltipContent = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const total = expenseData.reduce((sum, entry) => sum + entry.value, 0);
    const percentage = ((payload[0].value / total) * 100).toFixed(1);

    return (
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        border: '1px solid #ccc',
        borderRadius: '4px',
        padding: '8px',
        color: '#424242'
      }}>
        <p style={{ fontWeight: 'bold', margin: 0 }}>{`${payload[0].name}`}</p>
        <p style={{ margin: 0 }}>{`Gasto: $${payload[0].value}`}</p>
        <p style={{ margin: 0 }}>{`Porcentaje: ${percentage}%`}</p>
      </div>
    );
  }
  return null;
};


export const ExpensePieChart = () => (
  // Haz el contenedor lo suficientemente grande para mostrar el gráfico y la leyenda
  <ResponsiveContainer width="100%" height={180}>
    <PieChart>

      {/* 🛑 El Gráfico Circular */}
      <Pie
        data={expenseData}
        dataKey="value" // Campo para el valor del tamaño
        nameKey="name"  // Campo para el nombre de la leyenda/tooltip
        cx="50%" // Centro X
        cy="50%" // Centro Y
        innerRadius={45} // Crea el efecto de 'Donut' (anillo)
        outerRadius={60}
        paddingAngle={3} // Pequeña separación entre segmentos
        fill="#8884d8" // Color de relleno por defecto (será sobrescrito por Cells)
        labelLine={false} // Oculta las líneas de las etiquetas
      // label={renderCustomizedLabel} // Puedes añadir etiquetas con porcentajes si quieres
      >
        {/* Asigna un color diferente a cada segmento usando <Cell /> */}
        {expenseData.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>

      {/* 🛑 Tooltip para mostrar datos al pasar el ratón */}
      <Tooltip content={renderTooltipContent} />


    </PieChart>
  </ResponsiveContainer>
);

const Libcard = { StepsChart, DailySalesChart, ExpensePieChart };

export default Libcard;