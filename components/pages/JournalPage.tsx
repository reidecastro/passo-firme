import React from 'react';
import { JournalEntry } from '../../App';
import { ArrowLeftIcon, BookOpenIcon, CalendarIcon, EmojiHappyIcon, EmojiSmileIcon, EmojiMehIcon, EmojiFrownIcon, EmojiSadIcon } from '../ui/Icons';

interface JournalPageProps {
  entries: JournalEntry[];
  onBack: () => void;
}

const MOOD_MAP: { [key: string]: { label: string; icon: React.ReactNode; color: string; } } = {
    'great': { label: 'Ótimo', icon: <EmojiHappyIcon className="w-8 h-8" />, color: 'text-green-500' },
    'good': { label: 'Bem', icon: <EmojiSmileIcon className="w-8 h-8" />, color: 'text-lime-500' },
    'neutral': { label: 'Normal', icon: <EmojiMehIcon className="w-8 h-8" />, color: 'text-yellow-500' },
    'bad': { label: 'Mal', icon: <EmojiFrownIcon className="w-8 h-8" />, color: 'text-orange-500' },
    'awful': { label: 'Péssimo', icon: <EmojiSadIcon className="w-8 h-8" />, color: 'text-red-500' },
};

const JournalPage: React.FC<JournalPageProps> = ({ entries, onBack }) => {
    
  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <header className="mb-8">
        <button onClick={onBack} className="flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Voltar para o Painel
        </button>
      </header>
      <main>
        <h1 className="text-4xl font-bold text-slate-800 mb-6">Meu Diário</h1>

        {entries.length === 0 ? (
          <div className="bg-white text-center p-12 rounded-2xl shadow-lg">
            <BookOpenIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-slate-700">Nenhum registro encontrado</h2>
            <p className="text-slate-500 mt-2">Volte ao painel e registre como você está se sentindo hoje!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {entries.map(entry => {
              const moodInfo = MOOD_MAP[entry.mood] || { label: 'Desconhecido', icon: null, color: 'text-slate-500' };
              return (
                <div key={entry.id} className="bg-white p-6 rounded-2xl shadow-lg transition-transform transform hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4 flex-wrap gap-2">
                    <div className={`flex items-center gap-3 ${moodInfo.color}`}>
                        {moodInfo.icon}
                        <span className="text-2xl font-bold text-slate-800">{moodInfo.label}</span>
                    </div>
                    <div className="flex items-center text-sm text-slate-500 font-medium">
                        <CalendarIcon className="w-4 h-4 mr-1.5 flex-shrink-0" />
                        <span>{formatDateTime(entry.date)}</span>
                    </div>
                  </div>

                  {entry.triggers.length > 0 && (
                    <div className="mb-4">
                        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Gatilhos</h3>
                        <div className="flex flex-wrap gap-2">
                            {entry.triggers.map(trigger => (
                                <span key={trigger} className="px-2.5 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full">
                                    {trigger}
                                </span>
                            ))}
                        </div>
                    </div>
                  )}

                  {entry.note && (
                    <div>
                        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Nota</h3>
                        <p className="text-slate-700 bg-slate-50 p-3 rounded-lg leading-relaxed whitespace-pre-wrap">{entry.note}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default JournalPage;