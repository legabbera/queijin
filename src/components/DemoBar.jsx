import React from 'react';
import { useQueijin } from '../context/QueijinContext';
import { Sparkles, Shield, User, Store, Award } from 'lucide-react';

export default function DemoBar() {
  const { modoVisao, alternarModoVisao, clienteAtual, fidelidadeConfig } = useQueijin();

  return (
    <div className="bg-fazenda-dark text-creme-100 text-xs py-2 px-3 sm:px-6 sticky top-0 z-50 shadow-md border-b border-queijo/30">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Lado Esquerdo: Identificação do Modo */}
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-queijo opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-queijo"></span>
          </span>
          <span className="font-semibold tracking-wider uppercase text-[11px] text-queijo-light flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-queijo" /> Modo Demonstração PWA:
          </span>
          <span className="hidden sm:inline text-creme-200 text-[11px]">
            {modoVisao === 'cliente' 
              ? `Visualizando como Cliente (${clienteAtual.nome} • ${clienteAtual.bairro_preferido})` 
              : 'Painel do Dono & Gestão Móvel'}
          </span>
        </div>

        {/* Lado Direito: Botões de Alternância */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => alternarModoVisao('cliente')}
            className={`px-2.5 py-1 rounded-full font-medium transition-all flex items-center gap-1 text-[11px] ${
              modoVisao === 'cliente'
                ? 'bg-pasto text-white shadow-sm ring-1 ring-white/20 font-bold'
                : 'bg-fazenda/80 text-creme-200 hover:bg-fazenda'
            }`}
          >
            <User className="w-3 h-3" />
            <span>Demo Cliente</span>
            <span className="hidden md:inline text-[10px] opacity-80">({clienteAtual.selos_fidelidade}/{fidelidadeConfig.meta_compras} selos)</span>
          </button>

          <button
            onClick={() => alternarModoVisao('gestao')}
            className={`px-2.5 py-1 rounded-full font-medium transition-all flex items-center gap-1 text-[11px] ${
              modoVisao === 'gestao'
                ? 'bg-queijo text-fazenda-dark shadow-sm ring-1 ring-white/20 font-bold'
                : 'bg-fazenda/80 text-creme-200 hover:bg-fazenda'
            }`}
          >
            <Shield className="w-3 h-3" />
            <span>Demo Dono (Admin)</span>
            <span className="hidden md:inline text-[10px] opacity-80">(KPIs + Lotes)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
