import React, { useState, useEffect } from 'react';
import AuthPage from './components/pages/AuthPage';
import DashboardPage from './components/pages/DashboardPage';
import StepDetailPage from './components/pages/StepDetailPage';
import ChatPage, { Message } from './components/pages/ChatPage';
import JournalPage from './components/pages/JournalPage';
import ManageWhysPage from './components/pages/ManageWhysPage';
import PrivacyPolicyPage from './components/pages/PrivacyPolicyPage';
import HelpMapPage from './components/pages/HelpMapPage';
import { STEPS_DATA } from './data/steps';
import AppFooter from './components/ui/AppFooter';

// Interface para os dados de sobriedade do usuário
interface SobrietyData {
  firstStartDate: string; // Data do início da contagem
  streakStartDate: string; // Data do início da sequência atual
  relapseDates: string[]; // Array de datas de recaída (formato YYYY-MM-DD)
}

// Interface para as entradas do diário
export interface JournalEntry {
  id: string;
  date: string;
  mood: string;
  triggers: string[];
  note: string;
}

// Interface para os lembretes "Meu Porquê"
export interface WhyReminder {
    id: string;
    text: string;
    image?: string; // Base64 encoded image
}

type ActiveView = 'dashboard' | 'step' | 'chat' | 'journal' | 'manageWhys' | 'privacyPolicy' | 'helpMap';

const INITIAL_AI_MESSAGE: Message = {
    id: 'initial-ai-message',
    text: "Olá! Sou seu suporte de IA no PassoFirme. Estou aqui para te ouvir, sem julgamentos. Como você está se sentindo hoje?",
    sender: 'ai',
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState<string>('');
  
  const [completedSteps, setCompletedSteps] = useState(Array(STEPS_DATA.length).fill(false));
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  
  const [sobrietyData, setSobrietyData] = useState<SobrietyData | null>(null);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [myWhys, setMyWhys] = useState<WhyReminder[]>([]);
  const [chatMessages, setChatMessages] = useState<Message[]>([INITIAL_AI_MESSAGE]);


  // Efeito para salvar o progresso no localStorage
  useEffect(() => {
    if (isLoggedIn && userName) {
      // Salvar passos
      const progressKey = `passoFirmeCompletedSteps_${userName}`;
      localStorage.setItem(progressKey, JSON.stringify(completedSteps));
      
      // Salvar dados de sobriedade
      if (sobrietyData) {
        const sobrietyKey = `passoFirmeSobrietyData_${userName}`;
        localStorage.setItem(sobrietyKey, JSON.stringify(sobrietyData));
      }
      
      // Salvar entradas do diário
      const journalKey = `passoFirmeJournalEntries_${userName}`;
      localStorage.setItem(journalKey, JSON.stringify(journalEntries));

      // Salvar "Meus Porquês"
      const whysKey = `passoFirmeMyWhys_${userName}`;
      localStorage.setItem(whysKey, JSON.stringify(myWhys));

      // Salvar histórico do chat
      const chatKey = `passoFirmeChatHistory_${userName}`;
      localStorage.setItem(chatKey, JSON.stringify(chatMessages));
    }
  }, [completedSteps, sobrietyData, journalEntries, myWhys, chatMessages, userName, isLoggedIn]);


  const handleLogin = (name: string) => {
    setUserName(name);
    setIsLoggedIn(true);

    // Carregar progresso dos passos
    const progressKey = `passoFirmeCompletedSteps_${name}`;
    const savedProgressRaw = localStorage.getItem(progressKey);
    if (savedProgressRaw) {
      try {
        const savedProgress = JSON.parse(savedProgressRaw);
        if (Array.isArray(savedProgress) && savedProgress.length === STEPS_DATA.length) {
          setCompletedSteps(savedProgress);
        } else {
           setCompletedSteps(Array(STEPS_DATA.length).fill(false));
        }
      } catch (error) {
        console.error("Falha ao analisar progresso salvo:", error);
        setCompletedSteps(Array(STEPS_DATA.length).fill(false));
      }
    } else {
        setCompletedSteps(Array(STEPS_DATA.length).fill(false));
    }

    // Carregar ou inicializar dados de sobriedade
    const sobrietyKey = `passoFirmeSobrietyData_${name}`;
    const savedSobrietyDataRaw = localStorage.getItem(sobrietyKey);
    if (savedSobrietyDataRaw) {
        setSobrietyData(JSON.parse(savedSobrietyDataRaw));
    } else {
        const today = new Date().toISOString();
        const initialData: SobrietyData = {
            firstStartDate: today,
            streakStartDate: today,
            relapseDates: [],
        };
        setSobrietyData(initialData);
    }

    // Carregar entradas do diário
    const journalKey = `passoFirmeJournalEntries_${name}`;
    const savedJournalEntriesRaw = localStorage.getItem(journalKey);
    if (savedJournalEntriesRaw) {
        setJournalEntries(JSON.parse(savedJournalEntriesRaw));
    } else {
        setJournalEntries([]);
    }

    // Carregar "Meus Porquês"
    const whysKey = `passoFirmeMyWhys_${name}`;
    const savedWhysRaw = localStorage.getItem(whysKey);
    if (savedWhysRaw) {
        setMyWhys(JSON.parse(savedWhysRaw));
    } else {
        setMyWhys([]);
    }

    // Carregar histórico do chat
    const chatKey = `passoFirmeChatHistory_${name}`;
    const savedChatHistoryRaw = localStorage.getItem(chatKey);
    if (savedChatHistoryRaw) {
        const savedMessages = JSON.parse(savedChatHistoryRaw);
        setChatMessages(savedMessages.length > 0 ? savedMessages : [INITIAL_AI_MESSAGE]);
    } else {
        setChatMessages([INITIAL_AI_MESSAGE]);
    }
  };

  const handleLogout = () => {
    setUserName('');
    setIsLoggedIn(false);
    setActiveView('dashboard');
    setActiveStepIndex(null);
    setCompletedSteps(Array(STEPS_DATA.length).fill(false));
    setSobrietyData(null);
    setJournalEntries([]);
    setMyWhys([]);
    setChatMessages([INITIAL_AI_MESSAGE]);
  };
  
  const handleStepClick = (index: number) => {
    setActiveStepIndex(index);
    setActiveView('step');
  };

  const handleNavigateToDashboard = () => {
    setActiveStepIndex(null);
    setActiveView('dashboard');
  };

  const handleNavigateToPrivacyPolicy = () => {
    setActiveView('privacyPolicy');
  };

  const handleNavigateToHelpMap = () => {
    setActiveView('helpMap');
  };

  const handleToggleStepComplete = (index: number) => {
    const newCompletedSteps = [...completedSteps];
    newCompletedSteps[index] = !newCompletedSteps[index];
    setCompletedSteps(newCompletedSteps);
  };

  const handleStartChat = () => {
    setActiveView('chat');
  };

  const handleShowJournal = () => {
    setActiveView('journal');
  };

  const handleManageWhys = () => {
    setActiveView('manageWhys');
  };

  const handleRelapse = (relapseDate: Date) => {
      if (!sobrietyData) return;

      const relapseDateString = relapseDate.toISOString().split('T')[0];

      if (sobrietyData.relapseDates.includes(relapseDateString)) {
          return;
      }

      // A nova data de início da sequência é o dia *após* a recaída
      const newStreakStartDate = new Date(relapseDate);
      newStreakStartDate.setDate(newStreakStartDate.getDate() + 1);

      const newSobrietyData: SobrietyData = {
          ...sobrietyData,
          streakStartDate: newStreakStartDate.toISOString(),
          relapseDates: [...sobrietyData.relapseDates, relapseDateString].sort(),
      };

      setSobrietyData(newSobrietyData);
  };

  const handleAddJournalEntry = (entryData: Omit<JournalEntry, 'id' | 'date'>) => {
    const newEntry: JournalEntry = {
        ...entryData,
        id: `${new Date().toISOString()}-${Math.random()}`,
        date: new Date().toISOString(),
    };
    setJournalEntries(prevEntries => [...prevEntries, newEntry].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };
  
  const handleAddWhy = (whyData: Omit<WhyReminder, 'id'>) => {
      const newWhy: WhyReminder = {
          ...whyData,
          id: `${new Date().toISOString()}-${Math.random()}`,
      };
      setMyWhys(prevWhys => [newWhy, ...prevWhys]);
  };

  const handleDeleteWhy = (id: string) => {
      setMyWhys(prevWhys => prevWhys.filter(why => why.id !== id));
  };


  // Funções de cálculo
  const getDaysBetween = (d1: Date, d2: Date): number => {
    const oneDay = 1000 * 60 * 60 * 24;
    const end = new Date(d1);
    end.setHours(0, 0, 0, 0);
    const start = new Date(d2);
    start.setHours(0, 0, 0, 0);
    const diffTime = end.getTime() - start.getTime();
    return Math.round(diffTime / oneDay);
  };

  const calculateStats = () => {
    if (!sobrietyData) {
        return { currentStreak: 0, totalSoberDays: 0, totalRelapses: 0 };
    }
    const today = new Date();
    const uniqueRelapseDates = new Set(sobrietyData.relapseDates);

    // Corrigido: Adicionado +1 para tornar a contagem da sequência inclusiva
    let currentStreak = getDaysBetween(today, new Date(sobrietyData.streakStartDate)) + 1;
    currentStreak = Math.max(0, currentStreak);
    
    const totalDaysSinceStart = getDaysBetween(today, new Date(sobrietyData.firstStartDate));
    const totalSoberDays = Math.max(0, totalDaysSinceStart + 1 - uniqueRelapseDates.size);

    const totalRelapses = uniqueRelapseDates.size;

    return { currentStreak, totalSoberDays, totalRelapses };
  }

  const { currentStreak, totalSoberDays, totalRelapses } = calculateStats();
  
  const renderContent = () => {
    if (!isLoggedIn) {
      return <AuthPage onLogin={handleLogin} />;
    }

    switch(activeView) {
      case 'chat':
        return <ChatPage 
                  onBack={handleNavigateToDashboard} 
                  userName={userName} 
                  messages={chatMessages}
                  setMessages={setChatMessages}
                />;
      case 'step':
        if (activeStepIndex !== null) {
            const step = STEPS_DATA[activeStepIndex];
            return (
                <StepDetailPage
                step={step}
                isCompleted={completedSteps[activeStepIndex]}
                onBack={handleNavigateToDashboard}
                onToggleComplete={() => handleToggleStepComplete(activeStepIndex)}
                />
            );
        }
        // Fallback to dashboard if step index is null
        setActiveView('dashboard'); 
        return null;
      case 'journal':
        return <JournalPage entries={journalEntries} onBack={handleNavigateToDashboard} />;
      case 'manageWhys':
        return <ManageWhysPage 
                  whys={myWhys} 
                  onBack={handleNavigateToDashboard} 
                  onAddWhy={handleAddWhy} 
                  onDeleteWhy={handleDeleteWhy} 
                />;
      case 'privacyPolicy':
        return <PrivacyPolicyPage onBack={handleNavigateToDashboard} />;
      case 'helpMap':
        return <HelpMapPage onBack={handleNavigateToDashboard} />;
      case 'dashboard':
      default:
        return (
            <DashboardPage
                userName={userName}
                onLogout={handleLogout}
                completedSteps={completedSteps}
                onStepClick={handleStepClick}
                onStartChat={handleStartChat}
                currentStreak={currentStreak}
                totalSoberDays={totalSoberDays}
                totalRelapses={totalRelapses}
                onRelapse={handleRelapse}
                journalEntries={journalEntries}
                onAddJournalEntry={handleAddJournalEntry}
                onShowJournal={handleShowJournal}
                myWhys={myWhys}
                onManageWhys={handleManageWhys}
            />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans antialiased flex flex-col">
      <div className="flex-grow">
        {renderContent()}
      </div>
      <AppFooter 
        onNavigateToPrivacy={handleNavigateToPrivacyPolicy}
        onNavigateToHelpMap={handleNavigateToHelpMap}
      />
    </div>
  );
};

export default App;