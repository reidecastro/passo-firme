import React from 'react';
import AvoiderGame from '../game/AvoiderGame';

interface GameModalProps {
  onClose: () => void;
}

const GameModal: React.FC<GameModalProps> = ({ onClose }) => {
  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fade-in-fast" 
        onClick={onClose}
        role="dialog" 
        aria-modal="true" 
        aria-labelledby="game-modal-title"
    >
      <div 
        className="bg-slate-50 rounded-2xl shadow-xl w-full max-w-md overflow-hidden" 
        onClick={e => e.stopPropagation()}
      >
        <header className="bg-slate-100 p-4 border-b border-slate-200 flex justify-between items-center z-10">
            <h2 id="game-modal-title" className="text-xl font-bold text-slate-800">Desafio Passo Firme</h2>
            <button 
                onClick={onClose} 
                className="text-slate-500 hover:text-slate-800 transition-colors p-1 rounded-full"
                aria-label="Fechar modal"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </header>
        <div className="p-4 bg-gray-800">
          <AvoiderGame />
        </div>
      </div>
    </div>
  );
};

export default GameModal;