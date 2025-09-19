/**
 * Ventas totales
 * @module analytics/sales
 * @description Módulo para calcular las ventas totales del dia en dolares
 */
export const calculateTotalSales = (salesData) => {
  if (!salesData || salesData.length === 0) {
    return 0;
  }
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0'); // Sumamos 1 porque los meses van de 0 a 11
  const day = String(today.getDate()).padStart(2, '0'); // Formato YYYY-MM-DD
  const todayFormatted = `${year}-${month}-${day}`;
  const dailySales = salesData.filter(sale => {
    const saleDate = new Date(sale.date).toISOString().slice(0, 10);
    return saleDate === todayFormatted;
  });

  // Usa reduce para sumar todas las ventas de ese día
  const totalSales = dailySales.reduce((sum, sale) => {
    return sum + sale.sales;
  }, 0);

  return totalSales;
};


/**
 * Calcula el rendimiento anual a partir de un conjunto de datos de ventas.
 * @param {Array<Object>} salesData - Un array de objetos con { date: Date, sales: number }.
 * @returns {Array<Object>} Un array de objetos con el rendimiento anual.
 */

export const calculateYearlyPerformance = (salesData) => {
  if (!salesData || salesData.length < 2) {
    return [];
  }

  const sortedData = [...salesData].sort((a, b) => new Date(a.date) - new Date(b.date));

  const yearlySales = {};
  sortedData.forEach(sale => {
    const year = new Date(sale.date).getFullYear();
    if (!yearlySales[year]) {
      yearlySales[year] = [];
    }
    yearlySales[year].push(sale.sales);
  });

  const performanceResults = [];
  const years = Object.keys(yearlySales).sort();

  for (let i = 1; i < years.length; i++) {
    const previousYear = years[i - 1];
    const currentYear = years[i];

    const finalValuePreviousYear = yearlySales[previousYear][yearlySales[previousYear].length - 1];
    const finalValueCurrentYear = yearlySales[currentYear][yearlySales[currentYear].length - 1];

    const performance = (finalValueCurrentYear - finalValuePreviousYear) / finalValuePreviousYear;

    performanceResults.push({
      year: currentYear,
      fromYear: previousYear,
      performance: performance
    });
  }

  return performanceResults;
};

export const calculateGrowthRate = (data) => {
  const [initialValue, finalValue] = data;
  if (initialValue === 0) {
    return 0; // Evita la división por cero si el valor inicial es cero.
  }
  return ((finalValue - initialValue) / initialValue).toFixed(2) * 100; // Devuelve el porcentaje con dos decimales

};

/**
 * Obtiene las ventas iniciales y finales de un período de años.
 * @param {Array<Object>} salesData - Un array de objetos de ventas { date: string, sales: number }.
 * @param {number} startYear - El año de inicio del período.
 * @param {number} endYear - El año de fin del período.
 * @returns {Array<number>} Un array con dos elementos: [ventas_iniciales, ventas_finales].
 */
export const calculateAnnualSales = (salesData, yearStart, yearEnd) => {
  if (!salesData || salesData.length === 0) {
    return [0, 0];
  }

  // Ordena los datos por fecha para garantizar que el primer y último valor sean correctos
  const sortedData = [...salesData].sort((a, b) => new Date(a.date) - new Date(b.date));

  // Filtra los datos para incluir solo las ventas del rango de años
  const filteredSales = sortedData.filter(sale => {
    const year = new Date(sale.date).getFullYear();
    return year >= yearStart && year <= yearEnd;
  });

  // Si no se encuentran ventas en el rango, devuelve [0, 0] y muestra una advertencia
  if (filteredSales.length === 0) {
    console.warn("No se encontraron ventas en el rango de años especificado.");
    return [0, 0];
  }

  // Toma el valor de la primera y última venta del arreglo filtrado
  const initialSales = filteredSales[0].sales;
  const finalSales = filteredSales[filteredSales.length - 1].sales;

  // Devuelve el arreglo con los dos valores
  return [initialSales, finalSales];
};

const analytics = {
  calculateYearlyPerformance,
  calculateGrowthRate,
  calculateAnnualSales,
  calculateTotalSales,
};

export default analytics;