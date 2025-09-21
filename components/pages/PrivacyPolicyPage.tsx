import React from 'react';
import { ArrowLeftIcon } from '../ui/Icons';

interface PrivacyPolicyPageProps {
  onBack: () => void;
}

const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBack }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <header className="mb-8">
        <button onClick={onBack} className="flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Voltar para o Painel
        </button>
      </header>
      <main className="bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Política de Privacidade</h1>
        <p className="text-slate-600 mb-4">Última atualização: [Data Atual]</p>

        <p className="text-slate-700 leading-relaxed mb-4">
          Bem-vindo ao <strong>PassoFirme</strong>. Sua privacidade e anonimato são a nossa maior prioridade. Entendemos a sensibilidade da sua jornada e construímos este aplicativo com o compromisso fundamental de proteger seus dados e sua identidade.
        </p>

        <h2 className="text-xl font-bold text-slate-700 mt-6 mb-2">Seus Dados, Seu Controle Total</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          O PassoFirme foi projetado para funcionar de forma descentralizada. Isso significa que todas as informações que você insere no aplicativo — como seu nome de usuário (apelido), progresso nos passos, datas de sobriedade, registros no diário e suas motivações ("Meus Porquês") — são salvas <strong>exclusivamente no seu próprio dispositivo</strong> (celular, tablet ou computador) através do armazenamento local do navegador.
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-700 pl-4">
            <li><strong>Nós não temos acesso:</strong> A equipe do PassoFirme não pode ver, acessar, copiar ou compartilhar nenhuma de suas informações pessoais. Seus dados não são enviados para nenhum servidor central ou banco de dados nosso.</li>
            <li><strong>Anonimato garantido:</strong> Encorajamos o uso de apelidos ou nomes que não o identifiquem diretamente. Sua jornada é sua e de mais ninguém.</li>
            <li><strong>Se você limpar os dados do navegador</strong> para este site, todas as suas informações serão permanentemente apagadas.</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-700 mt-6 mb-2">Uso da Inteligência Artificial (IA)</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          Nossa funcionalidade de chat com IA utiliza a API do Google Gemini para processar suas mensagens e gerar respostas. As conversas são tratadas com segurança pela API, mas não são armazenadas em nossos servidores nem associadas à sua identidade pelo PassoFirme. O objetivo é oferecer um suporte conversacional momentâneo e anônimo.
        </p>
        
        <h2 className="text-xl font-bold text-slate-700 mt-6 mb-2">Sem Coleta de Dados de Terceiros</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          Não utilizamos cookies de rastreamento, ferramentas de análise de terceiros ou qualquer outro mecanismo para coletar informações sobre seu comportamento de uso.
        </p>

        <p className="text-slate-700 leading-relaxed mt-6">
          Seu compromisso com a sobriedade é um ato de coragem. Nosso compromisso é fornecer um espaço seguro para que você possa fazer isso com total paz de espírito.
        </p>
      </main>
    </div>
  );
};

export default PrivacyPolicyPage;
