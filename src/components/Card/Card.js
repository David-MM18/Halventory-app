import React from 'react';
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

const CardLib = {
  Card,
  useAnimateNumber
};

export default CardLib;