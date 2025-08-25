
import React, { useState } from 'react';
import { FoodItem, NutritionData } from '../types';
import CameraScanner from './CameraScanner';
import ManualFoodForm from './ManualFoodForm';
import { CameraIcon, ManualIcon } from './icons/Icons';

interface AddFoodScreenProps {
  onAddFood: (item: Omit<FoodItem, 'id'>) => void;
  onCancel: () => void;
}

type AddMode = 'options' | 'scan' | 'manual';

const AddFoodScreen: React.FC<AddFoodScreenProps> = ({ onAddFood, onCancel }) => {
  const [mode, setMode] = useState<AddMode>('options');
  const [scannedData, setScannedData] = useState<NutritionData | null>(null);

  const handleScanComplete = (data: NutritionData) => {
    setScannedData(data);
    setMode('manual');
  };

  const handleManualEntry = () => {
    setScannedData(null);
    setMode('manual');
  };
  
  const resetToOptions = () => {
    setMode('options');
    setScannedData(null);
  };

  const renderContent = () => {
    switch (mode) {
      case 'scan':
        return <CameraScanner onScanComplete={handleScanComplete} onCancel={() => setMode('options')} />;
      case 'manual':
        return <ManualFoodForm initialData={scannedData} onAddFood={onAddFood} onCancel={resetToOptions} />;
      case 'options':
      default:
        return (
          <div className="flex flex-col space-y-4">
             <button
              onClick={() => setMode('scan')}
              className="flex items-center justify-center w-full p-6 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105"
            >
              <CameraIcon />
              <span className="ml-3 text-lg font-semibold">Scan Nutrition Label</span>
            </button>
             <button
              onClick={handleManualEntry}
              className="flex items-center justify-center w-full p-6 bg-white text-gray-700 border border-gray-300 rounded-xl shadow-md hover:bg-gray-100 transition-all duration-300"
            >
              <ManualIcon />
              <span className="ml-3 text-lg font-semibold">Enter Manually</span>
            </button>
          </div>
        );
    }
  };

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Add Food</h1>
        <p className="text-gray-500">Log your meal by scanning or manual entry.</p>
      </header>
      {renderContent()}
    </div>
  );
};

export default AddFoodScreen;
