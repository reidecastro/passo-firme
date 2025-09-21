import React from 'react';

interface AppFooterProps {
  onNavigateToPrivacy: () => void;
  onNavigateToHelpMap: () => void;
}

const AppFooter: React.FC<AppFooterProps> = ({ onNavigateToPrivacy, onNavigateToHelpMap }) => {
  return (
    <footer className="bg-slate-200 text-slate-600 text-sm py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap justify-center sm:justify-start gap-x-6 gap-y-2">
          <button onClick={onNavigateToPrivacy} className="hover:text-blue-600 hover:underline transition-colors">Política de Privacidade</button>
          <span className="cursor-default">LGPD</span>
          <button onClick={onNavigateToHelpMap} className="hover:text-blue-600 hover:underline transition-colors">Útil</button>
          <a href="mailto:contato@passofirme.app" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 hover:underline transition-colors">Contato</a>
        </div>
        <p className="text-center sm:text-right">Desenvolvido por Reinaldo de Castro.</p>
      </div>
    </footer>
  );
};

export default AppFooter;