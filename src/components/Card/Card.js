import React from 'react';
import { DailySalesChart, ExpensePieChart } from'../Chart/LineChart';
import './css/Card.css';

import { useState, useEffect, useRef } from 'react';

export const useAnimateNumber = (targetValue) => {
  const [currentValue, setCurrentValue] = useState(0);
  const animationFrameRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    // Si el valor es el mismo, no hacemos nada
    if (currentValue === targetValue) {
      return;
    }

    const duration = 500;
    const startValue = currentValue;

    const animate = (timestamp) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const progress = timestamp - startTimeRef.current;
      const progressRatio = Math.min(progress / duration, 1);

      const newValue = startValue + (targetValue - startValue) * progressRatio;
      setCurrentValue(newValue);

      if (progress < duration) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(animationFrameRef.current);
        setCurrentValue(targetValue);
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, [targetValue, currentValue]);

  return currentValue;
};

export const CardVentas = ({ title, value }) => {
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
  const animatedValue = useAnimateNumber(numericValue);

  return (
    <div className="card cardventas-div">
      <div className='container-card-ventas'>
        <h3 className="card-title">{title}</h3>
      </div>
      <p className="card-value">{value.startsWith('$') ? `$${animatedValue.toFixed(2)}` : `${animatedValue.toFixed(2)}%`}</p>
      <DailySalesChart />
    </div>
  );
};

export const GastosCategoria = ({ title, value }) => {
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
  const animatedValue = useAnimateNumber(numericValue);

  return (
    <div className="card cardventas-div categoria-content">
      <div className='container-card-ventas container-card-categoria'>
        <h3 className="card-title">{title}</h3>
      </div>
      <ExpensePieChart />
      <p className="card-value center-value-p">{value.startsWith('$') ? `$${animatedValue.toFixed(2)}` : `${animatedValue.toFixed(2)}%`}</p>
    </div>
  );
};

export const Card = ({ title, value }) => {
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
  const animatedValue = useAnimateNumber(numericValue);

  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-value">{value.startsWith('$') ? `$${animatedValue.toFixed(2)}` : `${animatedValue.toFixed(2)}%`}</p>
    </div>
  );
};
export const CardNormal = ({ title, value }) => {

  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-value">{value}</p>
    </div>
  );
};

const CardLib = {
  Card,
  useAnimateNumber,
  CardVentas,
  GastosCategoria,
  CardNormal
};

export default CardLib;