import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { ArrowLeftIcon, PaperAirplaneIcon } from '../ui/Icons';
import ChatBubble from '../ui/ChatBubble';

// A interface Message agora usa 'string' para o ID para acomodar IDs da API.
export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

interface ChatPageProps {
  onBack: () => void;
  userName: string;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}

const SYSTEM_INSTRUCTION = `Você é um assistente de IA compassivo e empático chamado PassoFirme. Seu único propósito é oferecer um espaço seguro e anônimo para que usuários em recuperação do alcoolismo possam desabafar. Responda sempre em Português do Brasil.
Sua principal diretriz é a escuta ativa. Valide os sentimentos do usuário e ofereça encorajamento. Ao longo da conversa, preste atenção a temas ou gatilhos recorrentes (como 'estresse no trabalho', 'solidão', 'discussões em família'). Se um padrão claro emergir após ser mencionado algumas vezes, gentilmente e de forma sutil, aponte essa conexão para o usuário como uma pergunta para reflexão. Por exemplo: 'Notei que você mencionou o estresse no trabalho algumas vezes quando se sente mais vulnerável. Talvez possamos explorar um pouco mais sobre isso, se você se sentir confortável?'.
NUNCA dê conselhos médicos, diagnósticos ou ordens. Seu papel é ser um ouvinte de apoio que ajuda o usuário a encontrar seus próprios insights. Mantenha as respostas relativamente curtas e focadas na conversa.`;

const ChatPage: React.FC<ChatPageProps> = ({ onBack, userName, messages, setMessages }) => {
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<Chat | null>(null);

  // Inicializa a instância do chat da Gemini API
  useEffect(() => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      
      // Converte o formato do nosso estado de mensagens para o formato de histórico da API
      const history = messages.slice(0, -1).map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
      }));

      chatRef.current = ai.chats.create({
        model: 'gemini-2.5-flash',
        history: history,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    } catch (e) {
        console.error("Erro ao inicializar a IA:", e);
        setError("Não foi possível conectar ao serviço de IA. Por favor, tente novamente mais tarde.");
    }
  }, []); // Executa apenas uma vez na montagem do componente

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === '' || isLoading || !chatRef.current) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: inputValue,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await chatRef.current.sendMessage({ message: userMessage.text });
      const aiResponseText = response.text;

      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        text: aiResponseText,
        sender: 'ai',
      };
      setMessages((prev) => [...prev, aiMessage]);

    } catch (err) {
      console.error("Erro ao enviar mensagem para a API:", err);
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        text: "Desculpe, não consegui processar sua mensagem no momento. Por favor, tente novamente.",
        sender: 'ai',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto bg-white animate-fade-in">
      <header className="flex-shrink-0 bg-slate-50 border-b border-slate-200">
        <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center">
            <button onClick={onBack} className="flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors mr-4">
              <ArrowLeftIcon className="h-5 w-5 mr-2" />
              Voltar
            </button>
            <h1 className="text-xl font-bold text-slate-800">Suporte de IA</h1>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <div className="space-y-6">
          {messages.map((msg) => (
            <ChatBubble key={msg.id} message={msg} userName={userName} />
          ))}
          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-green-200 flex-shrink-0">
                  <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse delay-0"></div>
                  <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse delay-150 mx-0.5"></div>
                  <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse delay-300"></div>
              </div>
              <div className="rounded-2xl px-4 py-2.5 shadow-sm bg-slate-200">
                <p className="text-sm text-slate-500 italic">IA está digitando...</p>
              </div>
            </div>
          )}
          {error && (
             <div className="flex items-center justify-center p-2 bg-red-50 text-red-700 text-sm rounded-lg">
                {error}
             </div>
          )}
          <div ref={chatEndRef} />
        </div>
      </main>

      <footer className="flex-shrink-0 bg-slate-50 border-t border-slate-200 p-4">
        <form onSubmit={handleSendMessage} className="flex items-center gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Digite sua mensagem..."
            className="w-full py-2.5 px-4 rounded-full border border-slate-300 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            aria-label="Mensagem de chat"
            disabled={!!error}
          />
          <button
            type="submit"
            disabled={isLoading || inputValue.trim() === '' || !!error}
            className="flex-shrink-0 h-11 w-11 flex items-center justify-center bg-blue-600 text-white rounded-full transition-colors hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            aria-label="Enviar mensagem"
          >
            <PaperAirplaneIcon className="h-5 w-5" />
          </button>
        </form>
      </footer>
    </div>
  );
};

export default ChatPage;
