import React, { useState } from 'react';
import LoginForm from '../auth/LoginForm';
import SignUpForm from '../auth/SignUpForm';
import Logo from '../ui/Logo';

interface AuthPageProps {
  onLogin: (name: string) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center flex-grow bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Logo variant="full" />
          <p className="text-slate-600 mt-2">Seu companheiro na jornada para a sobriedade.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-lg transition-all duration-300">
          {isLoginView ? <LoginForm onLogin={onLogin} /> : <SignUpForm onLogin={onLogin} />}
        </div>
        <div className="text-center mt-6">
          <button
            onClick={() => setIsLoginView(!isLoginView)}
            className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
          >
            {isLoginView
              ? 'Não tem uma conta? Cadastre-se'
              : 'Já tem uma conta? Faça o login'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;