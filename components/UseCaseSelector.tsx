
import React from 'react';
import type { UseCase } from '../types';

interface UseCaseSelectorProps {
  useCases: UseCase[];
  onSelect: (useCase: UseCase) => void;
}

const UseCaseSelector: React.FC<UseCaseSelectorProps> = ({ useCases, onSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
      {useCases.map((useCase) => (
        <button
          key={useCase.id}
          onClick={() => onSelect(useCase)}
          className="bg-dark-card border border-dark-border rounded-lg p-6 text-left flex flex-col items-center md:items-start md:flex-row space-y-4 md:space-y-0 md:space-x-6 hover:bg-gray-800 hover:border-brand-secondary transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-brand-primary"
        >
          <div className="flex-shrink-0">{useCase.icon}</div>
          <div>
            <h3 className="text-xl font-bold text-light-text text-center md:text-left">{useCase.title}</h3>
            <p className="mt-2 text-medium-text text-center md:text-left">{useCase.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default UseCaseSelector;
