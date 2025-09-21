
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { UserIcon, MailIcon, LockClosedIcon } from '../ui/Icons';

interface SignUpFormProps {
  onLogin: (name: string) => void;
}

const SignUpForm: React.FC<SignUpFormProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("As senhas não coincidem.");
      return;
    }
    // Simulate signup and login
    onLogin(name || 'Novo Usuário');
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-slate-800 mb-1">Comece sua jornada</h2>
      <p className="text-center text-slate-500 mb-6">Crie sua conta para dar o primeiro passo.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="signup-name" className="text-sm font-medium text-slate-700 sr-only">Nome</label>
          <Input
            id="signup-name"
            type="text"
            placeholder="Seu nome ou apelido"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            icon={<UserIcon />}
          />
        </div>
        <div>
          <label htmlFor="signup-email" className="text-sm font-medium text-slate-700 sr-only">Email</label>
          <Input
            id="signup-email"
            type="email"
            placeholder="Seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            icon={<MailIcon />}
          />
        </div>
        <div>
          <label htmlFor="signup-password" className="text-sm font-medium text-slate-700 sr-only">Senha</label>
          <Input
            id="signup-password"
            type="password"
            placeholder="Crie uma senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            icon={<LockClosedIcon />}
          />
        </div>
        <div>
          <label htmlFor="signup-confirm-password" className="text-sm font-medium text-slate-700 sr-only">Confirmar Senha</label>
          <Input
            id="signup-confirm-password"
            type="password"
            placeholder="Confirme sua senha"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            icon={<LockClosedIcon />}
          />
        </div>
        <Button type="submit">Criar Conta</Button>
      </form>
    </div>
  );
};

export default SignUpForm;
