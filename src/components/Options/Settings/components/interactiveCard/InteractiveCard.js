import React, { useRef, useEffect, useState } from "react";
import './css/interactive.css';

const InteractiveCard = React.forwardRef(({ children, style }, ref) => {
    
  const cardRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      setMousePosition({ x: mouseX, y: mouseY });
    };

    const cardElement = cardRef.current;
    if (cardElement) {
      cardElement.addEventListener('mousemove', handleMouseMove);
    }

    // Función de limpieza para remover el listener cuando el componente se desmonta
    return () => {
      if (cardElement) {
        cardElement.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <div className="colum-div " ref={cardRef} style={{ '--mouse-x': `${mousePosition.x}px`, '--mouse-y': `${mousePosition.y}px` }}>
      {children}
    </div>
  );
});
export default InteractiveCard;