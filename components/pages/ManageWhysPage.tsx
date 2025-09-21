import React, { useState, useRef } from 'react';
import { WhyReminder } from '../../App';
import { ArrowLeftIcon, HeartIcon, PlusCircleIcon, XCircleIcon } from '../ui/Icons';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface ManageWhysPageProps {
  whys: WhyReminder[];
  onBack: () => void;
  onAddWhy: (whyData: Omit<WhyReminder, 'id'>) => void;
  onDeleteWhy: (id: string) => void;
}

const ManageWhysPage: React.FC<ManageWhysPageProps> = ({ whys, onBack, onAddWhy, onDeleteWhy }) => {
    const [text, setText] = useState('');
    const [image, setImage] = useState<string | undefined>(undefined);
    const [error, setError] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) { // 2MB limit
                setError('A imagem é muito grande. O limite é de 2MB.');
                return;
            }
            setError('');
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddClick = () => {
        if (!text.trim()) {
            setError('Por favor, escreva o texto da sua motivação.');
            return;
        }
        setError('');
        onAddWhy({ text, image });
        setText('');
        setImage(undefined);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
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
                <h1 className="text-4xl font-bold text-slate-800 mb-2">Minhas Motivações</h1>
                <p className="text-slate-600 mb-8">Adicione, veja e remova seus "porquês" - as razões que te mantêm forte na sua jornada.</p>

                <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                    <h2 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2"><PlusCircleIcon className="w-6 h-6 text-blue-600"/> Adicionar Nova Motivação</h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="why-text" className="block text-sm font-medium text-slate-600 mb-1">Motivação (texto)</label>
                            <textarea
                                id="why-text"
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder="Ex: Pela minha família, pela minha saúde..."
                                rows={3}
                                className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label htmlFor="why-image" className="block text-sm font-medium text-slate-600 mb-1">Imagem (opcional)</label>
                            <Input 
                                id="why-image"
                                type="file"
                                accept="image/png, image/jpeg"
                                onChange={handleImageChange}
                                ref={fileInputRef}
                            />
                            {image && <img src={image} alt="Pré-visualização" className="mt-4 rounded-lg max-h-40 border p-1" />}
                        </div>
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        <Button onClick={handleAddClick}>Adicionar</Button>
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-4">Sua Lista de "Porquês"</h2>
                    {whys.length === 0 ? (
                        <div className="bg-white text-center p-12 rounded-2xl shadow-lg">
                            <HeartIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-slate-700">Nenhuma motivação adicionada</h3>
                            <p className="text-slate-500 mt-2">Use o formulário acima para adicionar sua primeira razão para continuar firme!</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {whys.map(why => (
                                <div key={why.id} className="bg-white p-4 rounded-2xl shadow-lg flex items-start justify-between gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 p-3 rounded-full bg-rose-100">
                                            <HeartIcon className="w-6 h-6 text-rose-500" />
                                        </div>
                                        <div>
                                            {why.image && <img src={why.image} alt="Motivação" className="rounded-lg mb-2 max-h-48 w-auto border" />}
                                            <p className="text-slate-700 leading-relaxed">{why.text}</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => onDeleteWhy(why.id)} 
                                        className="flex-shrink-0 text-slate-400 hover:text-red-500 transition-colors p-1"
                                        aria-label="Remover motivação"
                                    >
                                        <XCircleIcon className="w-6 h-6" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default ManageWhysPage;
