import React from 'react';
import { useQueijin } from '../../context/QueijinContext';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  Palette, 
  MapPin, 
  CreditCard,
  ArrowLeft, 
  Sparkles, 
  AlertTriangle 
} from 'lucide-react';

export default function AdminLayout({ children, abaAdmin, setAbaAdmin }) {
  const { alternarModoVisao, produtos } = useQueijin();

  // Contar produtos com validade <= 7 dias
  const itensVencendo = produtos.filter(p => p.alerta_validade).length;

  const abas = [
    { id: 'dashboard', label: 'Dashboard & KPIs', icon: LayoutDashboard },
    { id: 'pagamentos', label: 'Pagamentos & Pix', icon: CreditCard },
    { id: 'produtos', label: 'Produtos & Validade', icon: Package, badge: itensVencendo > 0 ? `${itensVencendo} vencendo` : null },
    { id: 'crm', label: 'CRM & Grupos', icon: Users },
    { id: 'canvas', label: 'Estúdio MCP Canvas (QR)', icon: Palette, destaque: true },
    { id: 'rotas', label: 'Rotas & Paradas', icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-fazenda-dark">
      {/* Header do Backoffice */}
      <div className="bg-fazenda-dark text-creme-100 border-b border-white/10 px-4 sm:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img 
              src="/logo-queijin.png" 
              alt="Queijin Logo" 
              className="w-12 h-12 rounded-full object-contain shadow-md drop-shadow-sm border border-amber-400/40" 
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-editorial text-2xl font-extrabold text-white">
                  Queijin Gestão Móvel
                </h1>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-queijo/20 text-queijo-light uppercase tracking-wider border border-queijo/30">
                  Backoffice
                </span>
              </div>
              <p className="text-xs text-creme-200">
                Painel do Dono: Controle de Estoque por Lote, Rotas, CRM e Cartão Digital
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => alternarModoVisao('cliente')}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-creme-100 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border border-white/15"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar à Visão do Cliente</span>
            </button>
          </div>
        </div>

        {/* Barra de Sub-Navegação */}
        <div className="max-w-7xl mx-auto mt-6 flex overflow-x-auto gap-2 pb-1 border-t border-white/10 pt-4 scrollbar-none">
          {abas.map(tab => {
            const Icon = tab.icon;
            const ativo = abaAdmin === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setAbaAdmin(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                  ativo
                    ? 'bg-queijo text-fazenda-dark shadow-sm ring-1 ring-white/20'
                    : 'text-creme-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[9px] font-black animate-pulse">
                    {tab.badge}
                  </span>
                )}
                {tab.destaque && !tab.badge && (
                  <span className="text-queijo text-[10px]">✨</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Conteúdo da Aba Ativa */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
