import React, { useState, useEffect } from 'react';
import Logo from '../ui/Logo';
import TwelveSteps from '../steps/TwelveSteps';
import RelapseModal from '../modals/RelapseModal';
import SOSModal from '../modals/SOSModal';
import GameModal from '../modals/GameModal';
import { LightBulbIcon, LifebuoyIcon, HeartIcon, GameControllerIcon } from '../ui/Icons';
import JournalModule from '../journal/JournalModule';
import { JournalEntry, WhyReminder } from '../../App';
import Button from '../ui/Button';

const MOTIVATIONAL_TIPS = [
  "A jornada de mil quilômetros começa com um único passo.",
  "Acredite em você mesmo e em tudo que você é. Saiba que existe algo dentro de você que é maior que qualquer obstáculo.",
  "A força não vem da capacidade corporal, mas de uma vontade indomável.",
  "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
  "Não é o quão forte você bate, é o quão forte você aguenta apanhar e continuar avançando.",
  "Cada dia é uma nova chance, não um novo começo.",
  "A recuperação é um processo, não uma corrida.",
  "Você é mais forte do que pensa e mais capaz do que imagina.",
  "A sobriedade é uma jornada, não um destino.",
  "Não tenha medo de recomeçar. Desta vez, você não está começando do zero, está começando da experiência.",
  "A disciplina é a ponte entre metas e realizações.",
  "Lembre-se do motivo pelo qual você começou."
];

// Helper components and icons defined at the module level to prevent re-creation on render.
const SobrietyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const StreakIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const RelapseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const StatCard: React.FC<{
  icon: React.ReactNode;
  color: string;
  title: string;
  mainText: string;
  subText?: string;
  ctaText?: string;
  onClick?: () => void;
}> = ({ icon, color, title, mainText, subText, ctaText, onClick }) => {

  const cardContent = (
    <div className="bg-white p-5 rounded-2xl shadow-md flex flex-col h-full text-left">
      <div className="flex-grow">
        <div className={`p-3 rounded-full ${color} inline-block mb-4`}>
          {icon}
        </div>
        <p className="text-sm font-semibold text-slate-500">{title}</p>
        <p className="text-4xl font-bold text-slate-800 mt-1">{mainText}</p>
        {subText && (
          <p className="text-sm text-slate-600 mt-1">{subText}</p>
        )}
      </div>
      
      <div className="flex-shrink-0 mt-4 h-6 text-right">
        {onClick && ctaText && (
            <span className="font-semibold text-blue-600 text-sm group-hover:underline">
                {ctaText} &rarr;
            </span>
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        onClick={onClick}
        className="group w-full h-full text-left transition-transform transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded-2xl"
        aria-label={`${title}: ${mainText}. ${ctaText || ''}`}
      >
        {cardContent}
      </button>
    );
  }
  
  return <div className="h-full">{cardContent}</div>;
};


const TipOfTheDayCard: React.FC = () => {
  const [dailyTip, setDailyTip] = useState('');

  useEffect(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    // @ts-ignore
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    const tipIndex = dayOfYear % MOTIVATIONAL_TIPS.length;
    setDailyTip(MOTIVATIONAL_TIPS[tipIndex]);
  }, []);

  if (!dailyTip) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 p-3 rounded-full bg-indigo-500">
          <LightBulbIcon />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Dica do Dia</h2>
          <p className="text-slate-600 italic">"{dailyTip}"</p>
        </div>
      </div>
    </div>
  );
};


interface DashboardPageProps {
  userName: string;
  onLogout: () => void;
  completedSteps: boolean[];
  onStepClick: (index: number) => void;
  onStartChat: () => void;
  currentStreak: number;
  totalSoberDays: number;
  totalRelapses: number;
  onRelapse: (date: Date) => void;
  journalEntries: JournalEntry[];
  onAddJournalEntry: (entryData: Omit<JournalEntry, 'id' | 'date'>) => void;
  onShowJournal: () => void;
  myWhys: WhyReminder[];
  onManageWhys: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ 
    userName, 
    onLogout, 
    completedSteps, 
    onStepClick, 
    onStartChat,
    currentStreak,
    totalSoberDays,
    totalRelapses,
    onRelapse,
    journalEntries,
    onAddJournalEntry,
    onShowJournal,
    myWhys,
    onManageWhys,
}) => {
  const [isRelapseModalOpen, setIsRelapseModalOpen] = useState(false);
  const [isSOSModalOpen, setIsSOSModalOpen] = useState(false);
  const [isGameModalOpen, setIsGameModalOpen] = useState(false);

  const handleConfirmRelapse = (date: Date) => {
      onRelapse(date);
      setIsRelapseModalOpen(false);
  }

  return (
    <>
      <div className="bg-slate-50">
        <header className="bg-white shadow-sm sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <Logo variant="compact" />
            <div className="flex items-center space-x-4">
              <span className="text-slate-700 hidden sm:block">
                Bem-vindo, <span className="font-semibold">{userName}</span>
              </span>
               <button
                onClick={() => setIsSOSModalOpen(true)}
                className="px-3 py-2 text-sm font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-transform transform hover:scale-105 flex items-center gap-2"
                aria-label="Botão de Emergência S.O.S"
              >
                <LifebuoyIcon className="h-5 w-5" />
                <span className="hidden md:inline">S.O.S.</span>
              </button>
              <button
                onClick={onLogout}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
              >
                Sair
              </button>
            </div>
          </div>
        </header>
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-6">Seu Painel de Controle</h1>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Dias Sóbrios"
              mainText={`${totalSoberDays}`}
              subText="no total"
              icon={<SobrietyIcon />}
              color="bg-green-500"
            />
            <StatCard
              title="Sequência Atual"
              mainText={`${currentStreak}`}
              subText="dias consecutivos"
              icon={<StreakIcon />}
              color="bg-yellow-500"
            />
            <StatCard
              title="Recaídas"
              mainText={`${totalRelapses}`}
              subText={totalRelapses === 1 ? 'registro' : 'registros'}
              icon={<RelapseIcon />}
              color="bg-red-500"
              onClick={() => setIsRelapseModalOpen(true)}
              ctaText="Registrar"
            />
            <StatCard
              title="Minijogo"
              mainText="Desvie e Vença"
              subText="Distração positiva"
              icon={<GameControllerIcon className="h-6 w-6 text-white" />}
              color="bg-purple-500"
              onClick={() => setIsGameModalOpen(true)}
              ctaText="Jogar agora"
            />
          </div>
          
          <div className="mt-8">
            <TipOfTheDayCard />
          </div>

          <div className="mt-8">
            <JournalModule 
              onAddEntry={onAddJournalEntry}
              onShowJournal={onShowJournal}
              entries={journalEntries}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="bg-white p-6 rounded-xl shadow-md flex flex-col">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="flex-shrink-0 p-3 rounded-full bg-rose-500">
                    <HeartIcon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">Minhas Motivações</h2>
                    <p className="text-slate-600">Lembre-se do seu "porquê". Gerencie aqui seus motivos para continuar firme.</p>
                  </div>
                </div>
                <div className="flex-grow p-4 bg-slate-100 rounded-lg">
                    {myWhys.length > 0 ? (
                        <p className="text-slate-600 italic">"{myWhys[0].text}"</p>
                    ) : (
                        <p className="text-slate-500">Você ainda não adicionou nenhuma motivação.</p>
                    )}
                </div>
                <button
                    onClick={onManageWhys}
                    className="mt-4 w-full px-4 py-2 text-sm font-medium text-white bg-rose-600 rounded-lg hover:bg-rose-700 transition"
                >
                    Gerenciar "Meus Porquês"
                </button>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md flex flex-col">
                <h2 className="text-xl font-bold text-slate-800 mb-4">Fale com seu Suporte de IA</h2>
                <div className="flex-grow p-4 bg-slate-100 rounded-lg">
                    <p className="text-slate-600">Sempre que precisar conversar, seu companheiro de IA está aqui para ouvir. Lembre-se, isso não substitui o aconselhamento profissional.</p>
                </div>
                 <button
                      onClick={onStartChat}
                      className="mt-4 w-full px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition"
                  >
                      Iniciar Conversa
                  </button>
            </div>
          </div>
          

          <div className="mt-8">
            <TwelveSteps completedSteps={completedSteps} onStepClick={onStepClick} />
          </div>
          
        </main>
      </div>
      {isRelapseModalOpen && (
        <RelapseModal 
          onClose={() => setIsRelapseModalOpen(false)}
          onConfirm={handleConfirmRelapse}
        />
      )}
      {isSOSModalOpen && (
        <SOSModal
          onClose={() => setIsSOSModalOpen(false)}
          myWhys={myWhys}
        />
      )}
      {isGameModalOpen && (
        <GameModal
          onClose={() => setIsGameModalOpen(false)}
        />
      )}
    </>
  );
};

export default DashboardPage;