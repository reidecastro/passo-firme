import React, { useState, useEffect } from 'react';

const steps = [
  { text: 'Inspire...', duration: 4000 },
  { text: 'Segure', duration: 4000 },
  { text: 'Expire...', duration: 4000 },
  { text: 'Segure', duration: 4000 },
];

const BreathingExercise: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prevIndex) => (prevIndex + 1) % steps.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentStep = steps[stepIndex];
  const isBreathingIn = currentStep.text === 'Inspire...';

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 flex flex-col items-center justify-center text-center h-48">
      <div className="relative w-24 h-24 flex items-center justify-center mb-4">
        <div 
          className={`absolute w-full h-full bg-blue-100 rounded-full transition-transform duration-[4000ms] ease-in-out ${isBreathingIn ? 'scale-100' : 'scale-50'}`}
        />
        <div className="relative z-10">
          <p className="text-xl font-bold text-blue-700">{currentStep.text}</p>
          <p className="text-sm text-slate-500">(4 segundos)</p>
        </div>
      </div>
    </div>
  );
};

export default BreathingExercise;
