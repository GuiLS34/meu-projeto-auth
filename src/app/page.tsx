'use client';
import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';

export const LoginArea: React.FC = () => {
  const { usuario, login, logout } = useAuth();
  const [inputUsuario, setInputUsuario] = useState('');

  const handleLogin = () => {
    if (inputUsuario.trim()) {
      login(inputUsuario);
    }
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="space-y-5">
      {usuario ? (
        <div className="text-center space-y-4">
          <p className="text-xl font-semibold">
            👋 Bem-vindo, <span className="text-blue-400">{usuario}</span>
          </p>

          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 transition-all duration-200 py-2 px-4 rounded-lg font-medium shadow-md"
          >
            Sair
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Digite seu nome"
            value={inputUsuario}
            onChange={(e) => setInputUsuario(e.target.value)}
            className="w-full p-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-blue-500 hover:bg-blue-600 transition-all duration-200 py-2 px-4 rounded-lg font-semibold shadow-md"
          >
            Entrar
          </button>
        </div>
      )}
    </div>
  );
};

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-md border border-white/20">
        
        <h1 className="text-2xl font-bold text-center mb-6">
          🔐 Login
        </h1>

        <LoginArea />
      </div>

    </div>
  );
}