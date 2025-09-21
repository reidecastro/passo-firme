
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { MailIcon, LockClosedIcon } from '../ui/Icons';

interface LoginFormProps {
  onLogin: (name: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd validate and call an API.
    // Here we'll just simulate a login and extract a name from the email.
    const name = email.split('@')[0] || 'Usuário';
    onLogin(name);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-slate-800 mb-1">Bem-vindo de volta!</h2>
      <p className="text-center text-slate-500 mb-6">Continue sua jornada, um passo de cada vez.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="text-sm font-medium text-slate-700 sr-only">Email</label>
          <Input
            id="login-email"
            type="email"
            placeholder="Seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            icon={<MailIcon />}
          />
        </div>
        <div>
          <label htmlFor="login-password" className="text-sm font-medium text-slate-700 sr-only">Senha</label>
          <Input
            id="login-password"
            type="password"
            placeholder="Sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            icon={<LockClosedIcon />}
          />
        </div>
        <Button type="submit">Entrar</Button>
      </form>
    </div>
  );
};

export default LoginForm;
