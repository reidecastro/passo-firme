import React from 'react';
import BreathingExercise from '../sos/BreathingExercise';
import QuickDistractions from '../sos/QuickDistractions';
import { WhyReminder } from '../../App';
import { HeartIcon } from '../ui/Icons';

interface SOSModalProps {
  onClose: () => void;
  myWhys: WhyReminder[];
}

const SOSModal: React.FC<SOSModalProps> = ({ onClose, myWhys }) => {
  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fade-in-fast" 
        onClick={onClose}
        role="dialog" 
        aria-modal="true" 
        aria-labelledby="sos-modal-title"
    >
      <div 
        className="bg-slate-50 rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto" 
        onClick={e => e.stopPropagation()}
      >
        <header className="sticky top-0 bg-slate-100 p-4 border-b border-slate-200 flex justify-between items-center z-10">
            <h2 id="sos-modal-title" className="text-xl font-bold text-slate-800">Caixa de Ferramentas S.O.S.</h2>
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

        <div className="p-6 space-y-6">
            {/* My "Why" Reminders */}
            <section>
                <h3 className="text-lg font-semibold text-slate-700 mb-3">Lembre-se do seu "Porquê"</h3>
                {myWhys.length > 0 ? (
                    <div className="space-y-4 max-h-60 overflow-y-auto bg-white p-4 rounded-lg border">
                        {myWhys.map(why => (
                            <div key={why.id} className="flex items-start gap-3 p-3 bg-rose-50 rounded-md">
                                <HeartIcon className="h-6 w-6 text-rose-500 flex-shrink-0 mt-1" />
                                <div>
                                    {why.image && <img src={why.image} alt="Motivação" className="rounded-lg mb-2 max-h-40 w-auto" />}
                                    <p className="text-slate-700">{why.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center p-6 bg-white rounded-lg border border-dashed">
                        <p className="text-slate-500">Você ainda não adicionou suas motivações. Vá ao painel para cadastrar seu "porquê".</p>
                    </div>
                )}
            </section>
        
            {/* Guided Breathing */}
            <section>
                <h3 className="text-lg font-semibold text-slate-700 mb-3">Respiração Guiada</h3>
                <BreathingExercise />
            </section>
        
            {/* Quick Distractions */}
            <section>
                <h3 className="text-lg font-semibold text-slate-700 mb-3">Distrações Rápidas</h3>
                <QuickDistractions />
            </section>
        </div>
      </div>
    </div>
  );
};

export default SOSModal;
