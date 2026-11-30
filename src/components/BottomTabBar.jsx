import React from 'react';
import { useQueijin } from '../context/QueijinContext';
import { Home, Store, Calendar, Award, ShoppingBag } from 'lucide-react';

export default function BottomTabBar() {
  const { abaAtiva, setAbaAtiva, totalItens, setCarrinhoAberto } = useQueijin();

  const tabs = [
    { id: 'home', label: 'Início', icon: Home },
    { id: 'loja', label: 'Cardápio', icon: Store },
    { id: 'calendario', label: 'Bairros', icon: Calendar },
    { id: 'fidelidade', label: 'Fidelidade', icon: Award, destaque: true },
    { id: 'carrinho', label: 'Reserva', icon: ShoppingBag, isCart: true },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-creme-100/95 backdrop-blur-lg border-t border-fazenda/10 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(120,53,15,0.06)]">
      <div className="grid grid-cols-5 h-16 items-center px-1">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const ativo = abaAtiva === tab.id;

          if (tab.isCart) {
            return (
              <button
                key={tab.id}
                onClick={() => setCarrinhoAberto(true)}
                className="relative flex flex-col items-center justify-center h-full text-fazenda-dark transition-all"
              >
                <div className="relative">
                  <Icon className="w-5 h-5 text-fazenda" />
                  {totalItens > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-queijo text-fazenda-dark font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-creme-100">
                      {totalItens}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-bold mt-1 text-fazenda">
                  {tab.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              onClick={() => setAbaAtiva(tab.id)}
              className={`flex flex-col items-center justify-center h-full transition-all relative ${
                ativo ? 'text-fazenda-dark font-bold' : 'text-fazenda-light/60 hover:text-fazenda-dark'
              }`}
            >
              {ativo && (
                <span className="absolute top-1.5 w-8 h-1 bg-queijo rounded-full" />
              )}
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${ativo ? 'scale-110 text-fazenda' : ''}`} />
                {tab.destaque && !ativo && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-queijo" />
                )}
              </div>
              <span className={`text-[10px] mt-1 ${ativo ? 'font-black text-fazenda-dark' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
