import React from 'react';
import { SparklesIcon, UserIcon } from './Icons';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

interface ChatBubbleProps {
  message: Message;
  userName: string;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message, userName }) => {
  const isUser = message.sender === 'user';

  const bubbleClasses = isUser
    ? 'bg-blue-600 text-white self-end'
    : 'bg-slate-200 text-slate-800 self-start';
  
  const alignmentClasses = isUser ? 'flex-row-reverse' : 'flex-row';

  const avatar = isUser ? (
    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-300 text-blue-800 font-bold text-sm flex-shrink-0">
      {userName.charAt(0).toUpperCase()}
    </div>
  ) : (
    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-green-200 flex-shrink-0">
        <SparklesIcon className="h-5 w-5 text-green-700" />
    </div>
  );

  return (
    <div className={`flex items-start gap-3 max-w-lg ${alignmentClasses} ${isUser ? 'ml-auto' : 'mr-auto'}`}>
      {avatar}
      <div
        className={`rounded-2xl px-4 py-2.5 shadow-sm ${bubbleClasses}`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
      </div>
    </div>
  );
};

export default ChatBubble;
