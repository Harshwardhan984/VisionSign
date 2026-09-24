import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`card-duo p-6 bg-white ${onClick ? 'cursor-pointer hover:border-primary transition-all' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
