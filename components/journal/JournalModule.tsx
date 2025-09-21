import React, { useState } from 'react';
import { JournalEntry } from '../../App';
import { BookOpenIcon, CheckCircleIcon, EmojiHappyIcon, EmojiSmileIcon, EmojiMehIcon, EmojiFrownIcon, EmojiSadIcon } from '../ui/Icons';
import Button from '../ui/Button';

interface JournalModuleProps {
    onAddEntry: (entryData: Omit<JournalEntry, 'id' | 'date'>) => void;
    onShowJournal: () => void;
    entries: JournalEntry[];
}

const MOODS = [
    { value: 'great', label: 'Ótimo', icon: <EmojiHappyIcon className="w-10 h-10" />, color: 'text-green-500', hover: 'hover:bg-green-100' },
    { value: 'good', label: 'Bem', icon: <EmojiSmileIcon className="w-10 h-10" />, color: 'text-lime-500', hover: 'hover:bg-lime-100' },
    { value: 'neutral', label: 'Normal', icon: <EmojiMehIcon className="w-10 h-10" />, color: 'text-yellow-500', hover: 'hover:bg-yellow-100' },
    { value: 'bad', label: 'Mal', icon: <EmojiFrownIcon className="w-10 h-10" />, color: 'text-orange-500', hover: 'hover:bg-orange-100' },
    { value: 'awful', label: 'Péssimo', icon: <EmojiSadIcon className="w-10 h-10" />, color: 'text-red-500', hover: 'hover:bg-red-100' },
];

const TRIGGERS = [
    'Estresse', 'Ansiedade', 'Solidão', 'Cansaço', 'Fome', 'Insônia',
    'Discussão', 'Celebração', 'Lugar Específico', 'Pessoas', 'Tédio', 'Outro'
];

const JournalModule: React.FC<JournalModuleProps> = ({ onAddEntry, onShowJournal, entries }) => {
    const [selectedMood, setSelectedMood] = useState<string | null>(null);
    const [selectedTriggers, setSelectedTriggers] = useState<string[]>([]);
    const [note, setNote] = useState('');
    const [isSaved, setIsSaved] = useState(false);

    const toggleTrigger = (trigger: string) => {
        setSelectedTriggers(prev =>
            prev.includes(trigger)
                ? prev.filter(t => t !== trigger)
                : [...prev, trigger]
        );
    };

    const handleSave = () => {
        if (!selectedMood) return;

        onAddEntry({
            mood: selectedMood,
            triggers: selectedTriggers,
            note: note,
        });

        // Reset form and show confirmation
        setSelectedMood(null);
        setSelectedTriggers([]);
        setNote('');
        setIsSaved(true);
        setTimeout(() => {
            setIsSaved(false);
        }, 3000);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 p-3 rounded-full bg-cyan-500">
                        <BookOpenIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Diário de Sentimentos</h2>
                        <p className="text-slate-600">Como você se sente hoje? Registrar seus sentimentos ajuda a identificar padrões.</p>
                    </div>
                </div>
                <button
                    onClick={onShowJournal}
                    className="flex-shrink-0 ml-4 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
                >
                    Ver meu diário
                </button>
            </div>


            {isSaved ? (
                <div className="text-center py-10 transition-opacity duration-300">
                    <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-slate-700">Registro salvo com sucesso!</h3>
                    <p className="text-slate-500">Continue fazendo um ótimo trabalho.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-3">1. Qual o seu humor?</label>
                        <div className="flex justify-around items-center flex-wrap gap-2">
                            {MOODS.map(({ value, label, icon, color, hover }) => (
                                <button
                                    key={value}
                                    onClick={() => setSelectedMood(value)}
                                    className={`flex flex-col items-center p-2 rounded-lg transition-all duration-200 w-20 ${color} ${selectedMood === value ? `bg-opacity-20 ${hover.replace('hover:', '')} ring-2 ring-current` : `bg-opacity-0 ${hover}`}`}
                                    aria-pressed={selectedMood === value}
                                    title={label}
                                >
                                    {icon}
                                    <span className={`mt-1 text-xs font-semibold ${selectedMood === value ? 'text-slate-800' : 'text-slate-500'}`}>{label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-3">2. Quais gatilhos você identificou? (Opcional)</label>
                        <div className="flex flex-wrap gap-2">
                            {TRIGGERS.map(trigger => (
                                <button
                                    key={trigger}
                                    onClick={() => toggleTrigger(trigger)}
                                    className={`px-3 py-1.5 text-sm font-medium rounded-full border transition-colors ${selectedTriggers.includes(trigger) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}`}
                                    aria-pressed={selectedTriggers.includes(trigger)}
                                >
                                    {trigger}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="journal-note" className="block text-sm font-semibold text-slate-700 mb-2">3. Adicione uma nota (Opcional)</label>
                        <textarea
                            id="journal-note"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Descreva seu dia, seus pensamentos ou sentimentos..."
                            rows={3}
                            className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        ></textarea>
                    </div>

                    <div>
                        <Button onClick={handleSave} disabled={!selectedMood}>
                            Salvar Registro
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JournalModule;