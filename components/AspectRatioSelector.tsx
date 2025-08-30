import React from 'react';
import type { AspectRatio } from '../types';

interface AspectRatioSelectorProps {
  selectedRatio: AspectRatio;
  onRatioChange: (ratio: AspectRatio) => void;
}

const AspectRatioButton: React.FC<{
  ratio: AspectRatio;
  label: string;
  isSelected: boolean;
  onClick: (ratio: AspectRatio) => void;
}> = ({ ratio, label, isSelected, onClick }) => {
  const baseClasses = "w-full py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800";
  const selectedClasses = "bg-indigo-600 text-white shadow-lg";
  const unselectedClasses = "bg-gray-700 text-gray-300 hover:bg-gray-600";
  return (
    <button
      onClick={() => onClick(ratio)}
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
    >
      {label}
    </button>
  );
};

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ selectedRatio, onRatioChange }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <AspectRatioButton
        ratio="16:9"
        label="16:9 (Horizontal)"
        isSelected={selectedRatio === '16:9'}
        onClick={onRatioChange}
      />
      <AspectRatioButton
        ratio="9:16"
        label="9:16 (Vertical)"
        isSelected={selectedRatio === '9:16'}
        onClick={onRatioChange}
      />
    </div>
  );
};

export default AspectRatioSelector;
