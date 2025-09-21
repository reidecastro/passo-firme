import React, { useState, useEffect } from 'react';
import { QuizData, QuizQuestion } from '../../data/steps';
import { CheckCircleIcon, XCircleIcon } from '../ui/Icons';

type AnswerStatus = 'unanswered' | 'correct' | 'incorrect';

interface AnswerState {
  selected: number | null;
  status: AnswerStatus;
}

interface QuizProps {
  quizData: QuizData;
  onComplete: () => void;
  isCompleted: boolean;
}

const Quiz: React.FC<QuizProps> = ({ quizData, onComplete, isCompleted }) => {
  const getInitialAnswers = (): AnswerState[] => {
    return quizData.questions.map((q) => ({
      selected: isCompleted ? q.correctAnswerIndex : null,
      status: isCompleted ? 'correct' : 'unanswered',
    }));
  };

  const [answers, setAnswers] = useState<AnswerState[]>(getInitialAnswers());

  useEffect(() => {
    const allCorrect = answers.every((a) => a.status === 'correct');
    if (allCorrect) {
      onComplete();
    }
  }, [answers, onComplete]);

  const handleSelectAnswer = (questionIndex: number, optionIndex: number) => {
    if (answers[questionIndex].status === 'correct') return; // Don't allow changing a correct answer

    const newAnswers = [...answers];
    const isCorrect = quizData.questions[questionIndex].correctAnswerIndex === optionIndex;
    
    newAnswers[questionIndex] = {
      selected: optionIndex,
      status: isCorrect ? 'correct' : 'incorrect',
    };

    setAnswers(newAnswers);
  };

  return (
    <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
      <h3 className="text-lg font-bold text-slate-800 mb-4">{quizData.title}</h3>
      <div className="space-y-6">
        {quizData.questions.map((q, questionIndex) => (
          <div key={questionIndex}>
            <p className="font-semibold text-slate-700 mb-3">{`${questionIndex + 1}. ${q.question}`}</p>
            <div className="space-y-2">
              {q.options.map((option, optionIndex) => {
                const answerState = answers[questionIndex];
                const isSelected = answerState.selected === optionIndex;
                const isCorrectAnswer = q.correctAnswerIndex === optionIndex;
                
                let optionClasses = "flex items-center w-full text-left p-3 rounded-lg border-2 transition-colors duration-200";
                
                if (answerState.status === 'unanswered' || (answerState.status === 'incorrect' && !isSelected)) {
                    optionClasses += " border-slate-300 bg-white hover:bg-slate-100 cursor-pointer";
                } else if (answerState.status === 'correct' && isSelected) {
                    optionClasses += " border-green-500 bg-green-50 text-green-800 font-semibold cursor-default";
                } else if (answerState.status === 'incorrect' && isSelected) {
                    optionClasses += " border-red-500 bg-red-50 text-red-800 font-semibold cursor-pointer";
                } else {
                    optionClasses += " border-slate-200 bg-slate-100 text-slate-500 cursor-default";
                }

                return (
                  <button
                    key={optionIndex}
                    onClick={() => handleSelectAnswer(questionIndex, optionIndex)}
                    disabled={answerState.status === 'correct'}
                    className={optionClasses}
                  >
                    <div className={`w-5 h-5 mr-3 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                      isSelected ? 'border-transparent bg-blue-500' : 'border-slate-400'
                    }`}>
                        {isSelected && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                    <span className="flex-grow">{option}</span>
                  </button>
                );
              })}
            </div>
            {answers[questionIndex].status === 'correct' && (
                <div className="mt-2 flex items-center text-sm text-green-600">
                    <CheckCircleIcon className="h-5 w-5 mr-1.5" />
                    <span>Parabéns, você acertou!</span>
                </div>
            )}
            {answers[questionIndex].status === 'incorrect' && (
                <div className="mt-2 flex items-center text-sm text-red-600">
                    <XCircleIcon className="h-5 w-5 mr-1.5" />
                    <span>Você errou! Tente de novo.</span>
                </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Quiz;
