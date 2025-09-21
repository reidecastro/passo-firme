import React from 'react';
import { CheckIcon } from '../ui/Icons';
import { STEPS_DATA } from '../../data/steps';

interface TwelveStepsProps {
  completedSteps: boolean[];
  onStepClick: (index: number) => void;
}

const TwelveSteps: React.FC<TwelveStepsProps> = ({ completedSteps, onStepClick }) => {
  const completedCount = completedSteps.filter(Boolean).length;
  const progressPercentage = Math.round((completedCount / STEPS_DATA.length) * 100);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Os Doze Passos</h2>
      
      <div className="grid grid-cols-3 gap-4">
        {STEPS_DATA.map((step, index) => {
          const isCompleted = completedSteps[index];
          return (
            <button
              key={index}
              onClick={() => onStepClick(index)}
              title={step.text}
              className={`p-4 rounded-lg text-center font-semibold transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 flex flex-col items-center justify-center aspect-square relative
                ${
                  isCompleted
                    ? 'bg-green-500 text-white shadow-lg focus:ring-green-400'
                    : 'bg-blue-100 text-blue-800 hover:bg-blue-200 focus:ring-blue-500'
                }`}
            >
              <span className="text-sm">Passo</span>
              <span className="text-3xl font-bold">{index + 1}</span>
              {isCompleted && (
                  <div className="absolute top-2 right-2 bg-white rounded-full p-0.5 shadow">
                    <CheckIcon className="h-4 w-4 text-green-500" />
                  </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold text-slate-700">Seu Progresso</h3>
            <span className="text-lg font-bold text-blue-600">{progressPercentage}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-blue-600 h-4 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default TwelveSteps;
