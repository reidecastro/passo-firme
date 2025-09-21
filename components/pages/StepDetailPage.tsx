import React, { useState, useEffect } from 'react';
import { ArrowLeftIcon, CheckIcon } from '../ui/Icons';
import Button from '../ui/Button';
import { StepData } from '../../data/steps';
import Quiz from '../steps/Quiz';

interface StepDetailPageProps {
  step: StepData;
  isCompleted: boolean;
  onBack: () => void;
  onToggleComplete: () => void;
}

const StepDetailPage: React.FC<StepDetailPageProps> = ({ step, isCompleted, onBack, onToggleComplete }) => {
  const hasQuiz = step.quiz && step.quiz.questions.length > 0;
  
  // If the step is already completed, the quiz is considered passed.
  // Otherwise, it needs to be completed by the user.
  const [quizPassed, setQuizPassed] = useState(isCompleted);

  useEffect(() => {
      // If the user un-completes a step with a quiz, reset the quiz state.
      // And ensure the button becomes enabled for re-completion.
      if (!isCompleted) {
          setQuizPassed(false);
      } else {
          setQuizPassed(true);
      }
  }, [isCompleted]);

  const handleQuizComplete = () => {
    setQuizPassed(true);
  };
  
  // The user can mark the step as complete if there's no quiz, or if they've passed the quiz.
  const canCompleteStep = !hasQuiz || quizPassed;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <header className="mb-8">
        <button onClick={onBack} className="flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Voltar para o Painel
        </button>
      </header>
      <main className="bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex justify-between items-start">
            <div>
                <h1 className="text-4xl font-bold text-slate-800">{step.title}</h1>
                <p className="mt-2 text-lg text-slate-600">{step.text}</p>
            </div>
            {isCompleted && (
                <div className="flex-shrink-0 ml-4 flex items-center bg-green-100 text-green-800 font-semibold px-4 py-1 rounded-full">
                    <CheckIcon className="h-5 w-5 mr-2" />
                    <span>Concluído</span>
                </div>
            )}
        </div>
        
        <hr className="my-6 border-slate-200" />
        
        <div>
            <h2 className="text-xl font-bold text-slate-700 mb-3">Reflexão sobre o Passo</h2>
            <p className="text-slate-700 leading-relaxed whitespace-pre-line">{step.details}</p>
        </div>

        {hasQuiz && (
            <div className="mt-8">
                <Quiz quizData={step.quiz!} onComplete={handleQuizComplete} isCompleted={isCompleted} />
            </div>
        )}

        <div className="mt-8">
            <Button 
                onClick={onToggleComplete} 
                variant={isCompleted ? 'secondary' : 'primary'}
                disabled={!isCompleted && !canCompleteStep}
            >
                {isCompleted ? 'Marcar como não concluído' : 'Marcar como Concluído'}
            </Button>
        </div>
      </main>
    </div>
  );
};

export default StepDetailPage;