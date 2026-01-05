import React from 'react';

interface NumberStepperProps {
  value: number;
  onChange: (newValue: number) => void;
  step?: number;
  precision?: number;
}

export const NumberStepper: React.FC<NumberStepperProps> = ({ 
  value, 
  onChange, 
  step = 0.1,
  precision = 2
}) => {

  const handleIncrement = () => {
    onChange(parseFloat((value + step).toFixed(precision)));
  };

  const handleDecrement = () => {
    onChange(parseFloat((value - step).toFixed(precision)));
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center bg-brand-bg border border-brand-border rounded-lg">
        <button
          onClick={handleDecrement}
          className="px-3 py-2 text-brand-secondary-text hover:text-brand-primary-text transition-colors"
          aria-label="Diminuir valor"
        >
          &ndash;
        </button>
        <span className="px-4 py-2 font-mono text-brand-primary-text text-center w-20">
          {value.toFixed(precision).replace('.', ',')}
        </span>
        <button
          onClick={handleIncrement}
          className="px-3 py-2 text-brand-secondary-text hover:text-brand-primary-text transition-colors"
          aria-label="Aumentar valor"
        >
          +
        </button>
      </div>
    </div>
  );
};