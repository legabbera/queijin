import React from 'react';
import { useQueijin } from '../context/QueijinContext';
import { ShoppingBag, MapPin, MessageCircle, Shield, Award, Calendar, Sparkles } from 'lucide-react';

export default function Navbar() {
  const { 
    abaAtiva, 
    setAbaAtiva, 
    bairroSelecionado, 
    totalItens, 
    totalGeral, 
    setCarrinhoAberto,
    alternarModoVisao,
    clienteAtual,
    fidelidadeConfig
  } = useQueijin();

  const links = [
    { id: 'home', label: 'Início' },
    { id: 'loja', label: 'Loja & Reserva' },
    { id: 'calendario', label: 'Bairros & Paradas' },
    { id: 'fidelidade', label: 'Cartão Fidelidade', destaque: true },
    { id: 'beneficios', label: 'Por que Artesanal?' },
  ];

  return (
    <header className="bg-creme-100/95 backdrop-blur-md sticky top-[37px] z-40 border-b border-fazenda/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Logo Artesanal Queijin */}
        <div 
          onClick={() => setAbaAtiva('home')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-queijo to-queijo-dark flex items-center justify-center shadow-md shadow-queijo/20 group-hover:scale-105 transition-transform border border-amber-200">
            <span className="text-2xl drop-shadow-sm">🧀</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-editorial text-2xl sm:text-3xl font-extrabold tracking-tight text-fazenda-dark">
                Queijin
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-fazenda border border-amber-200/60 uppercase tracking-widest hidden sm:inline">
                Minas
              </span>
            </div>
            <p className="text-[11px] text-fazenda-light font-medium -mt-1 hidden sm:block">
              Laticínios Artesanais por Bairro
            </p>
          </div>
        </div>

        {/* Links Desktop */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {links.map(link => {
            const ativo = abaAtiva === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setAbaAtiva(link.id)}
                className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  ativo
                    ? 'bg-amber-100/80 text-fazenda-dark shadow-sm border border-amber-200/50'
                    : 'text-fazenda-dark/70 hover:text-fazenda-dark hover:bg-creme-200/60'
                }`}
              >
                {link.destaque && (
                  <span className="text-queijo text-xs">⭐</span>
                )}
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Ações da Direita */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Indicador de Bairro Atual */}
          <button
            onClick={() => setAbaAtiva('loja')}
            className="flex items-center gap-1.5 bg-white/80 hover:bg-white text-fazenda-dark px-2.5 py-1.5 rounded-xl border border-amber-200/60 shadow-sm text-xs font-medium transition-all group"
            title="Clique para alterar seu bairro"
          >
            <MapPin className="w-3.5 h-3.5 text-queijo group-hover:animate-bounce" />
            <span className="font-semibold text-fazenda-dark truncate max-w-[90px] sm:max-w-none">
              {bairroSelecionado.bairro}
            </span>
            <span className="text-[10px] text-pasto-dark font-bold bg-pasto/10 px-1 py-0.2 rounded hidden sm:inline">
              {bairroSelecionado.dia_semana.split('-')[0]}
            </span>
          </button>

          {/* Botão Carrinho / Sacola de Reservas */}
          <button
            onClick={() => setCarrinhoAberto(true)}
            className="relative bg-fazenda-dark hover:bg-fazenda text-creme-100 px-3.5 py-2 rounded-xl flex items-center gap-2.5 shadow-md shadow-fazenda/10 transition-all font-semibold text-xs sm:text-sm"
          >
            <ShoppingBag className="w-4 h-4 text-queijo" />
            <span className="hidden sm:inline">Reserva</span>
            <span className="bg-queijo text-fazenda-dark text-[11px] font-black px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
              {totalItens}
            </span>
            {totalItens > 0 && (
              <span className="hidden md:inline font-bold text-queijo-light pl-1 border-l border-white/20">
                R$ {totalGeral.toFixed(2)}
              </span>
            )}
          </button>

          {/* Botão de Painel Gestão (Atalho) */}
          <button
            onClick={() => alternarModoVisao('gestao')}
            className="hidden xl:flex items-center gap-1 text-xs text-fazenda/70 hover:text-fazenda p-2 rounded-xl hover:bg-amber-100/50 transition-colors"
            title="Acessar Painel do Dono"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>
        </div>
      </div>
    </header>
  );
}
