import React, { useState } from 'react';
import { useQueijin } from '../../context/QueijinContext';
import confetti from 'canvas-confetti';
import { 
  Award, 
  Gift, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  Share2, 
  ShieldCheck,
  ShoppingBag
} from 'lucide-react';

export default function FidelidadePage() {
  const { 
    clienteAtual, 
    fidelidadeConfig, 
    simularNovaCompraFidelidade, 
    setAbaAtiva 
  } = useQueijin();

  const [copiado, setCopiado] = useState(false);

  const meta = fidelidadeConfig.meta_compras;
  const selosAtuais = clienteAtual.selos_fidelidade;
  const progresso = Math.min(100, Math.round((selosAtuais / meta) * 100));

  const handleSimularCompra = () => {
    simularNovaCompraFidelidade();
    if (selosAtuais + 1 >= meta) {
      // Disparo comemorativo de confete
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const copiarCupom = () => {
    navigator.clipboard?.writeText(fidelidadeConfig.codigo_aniversario);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-10 pb-20">
      
      {/* Cabeçalho */}
      <div className="text-center space-y-2">
        <span className="text-xs font-black uppercase tracking-widest text-queijo-dark inline-flex items-center gap-1.5">
          <Award className="w-4 h-4" /> Clube do Queijeiro Fiel
        </span>
        <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-fazenda-dark">
          Seu Cartão Fidelidade Digital
        </h1>
        <p className="text-xs sm:text-sm text-fazenda-light max-w-lg mx-auto">
          Cada compra realizada na unidade móvel do seu bairro carimba 1 selo. Ao completar {meta} selos, retire um brinde especial da fazenda.
        </p>
      </div>

      {/* O CARTÃO DIGITAL ESTILO PASSAPORTE */}
      <div className="relative bg-gradient-to-br from-fazenda-dark via-fazenda to-fazenda-dark text-creme-100 rounded-3xl p-6 sm:p-8 shadow-artesanal-lg border border-amber-300/40 overflow-hidden">
        
        {/* Marca d'água de queijo */}
        <div className="absolute -right-8 -bottom-8 text-9xl opacity-10 select-none pointer-events-none">
          🧀
        </div>

        <div className="relative z-10 space-y-6">
          
          {/* Topo do Cartão */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
            <div className="flex items-center gap-3">
              <img 
                src="/logo-queijin.png" 
                alt="Queijin" 
                className="w-12 h-12 rounded-full object-contain shadow-md" 
              />
              <div>
                <h3 className="font-editorial text-xl font-bold text-creme-50">
                  {clienteAtual.nome}
                </h3>
                <p className="text-xs text-queijo-light font-medium">
                  Morador(a) da {clienteAtual.bairro_preferido} • {clienteAtual.whatsapp}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-creme-200 uppercase font-black tracking-wider block">
                Status do Cartão
              </span>
              <span className="text-sm font-black text-queijo">
                {selosAtuais} de {meta} Selos Acumulados
              </span>
            </div>
          </div>

          {/* GRID DOS SELOS INTERATIVOS */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-creme-200">Progresso da Recompensa</span>
              <span className="font-black text-queijo">{progresso}%</span>
            </div>

            {/* Barra de Progresso */}
            <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden p-0.5 border border-white/10">
              <div 
                className="bg-gradient-to-r from-queijo to-amber-300 h-full rounded-full transition-all duration-500 shadow-sm"
                style={{ width: `${progresso}%` }}
              />
            </div>

            {/* Os 10 Selos */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 sm:gap-3 pt-3">
              {Array.from({ length: meta }).map((_, index) => {
                const preenchido = index < selosAtuais;
                const isUltimo = index === meta - 1;

                return (
                  <div
                    key={index}
                    className={`aspect-square rounded-2xl border flex flex-col items-center justify-center p-1 transition-all ${
                      preenchido
                        ? 'bg-amber-100 text-fazenda-dark border-queijo shadow-md shadow-queijo/20 transform scale-105'
                        : 'bg-white/5 border-white/15 text-creme-200/40'
                    }`}
                  >
                    {preenchido ? (
                      <span className="text-lg sm:text-2xl drop-shadow-sm select-none">
                        🧀
                      </span>
                    ) : (
                      <span className="font-mono text-xs font-bold">
                        {index + 1}
                      </span>
                    )}

                    {isUltimo && (
                      <span className="text-[8px] font-black uppercase text-queijo mt-0.5">
                        Prêmio
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recompensa */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs bg-white/5 p-4 rounded-2xl border border-white/10">
            <div>
              <span className="text-[10px] text-queijo font-black uppercase tracking-wider block">
                🎁 Recompensa ao Completar:
              </span>
              <p className="font-bold text-creme-100">
                {fidelidadeConfig.recompensa_descricao}
              </p>
            </div>

            <button
              onClick={handleSimularCompra}
              className="px-4 py-2 bg-queijo hover:bg-queijo-light text-fazenda-dark font-black text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 flex-shrink-0"
              title="Clique para testar o acúmulo de selos no protótipo"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simular Nova Compra (+1 Selo)</span>
            </button>
          </div>

        </div>
      </div>

      {/* CARD DO ANIVERSARIANTE DO MÊS */}
      {clienteAtual.aniversariante_mes && (
        <div className="bg-gradient-to-r from-amber-100 via-creme-100 to-amber-200/60 rounded-3xl p-6 sm:p-8 border border-amber-300 shadow-artesanal flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-amber-200 text-3xl flex items-center justify-center shadow-sm flex-shrink-0">
              🎂
            </div>
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-fazenda-dark text-[10px] font-black uppercase tracking-wider">
                Presente Queijin
              </span>
              <h3 className="font-editorial text-2xl font-bold text-fazenda-dark mt-1">
                Feliz Aniversário, {clienteAtual.nome.split(' ')[0]}!
              </h3>
              <p className="text-xs text-fazenda-light mt-0.5">
                Você tem <strong>{fidelidadeConfig.cupom_aniversario_porcentagem}% de desconto</strong> em qualquer pedido feito neste mês de aniversário!
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2 flex-shrink-0 w-full sm:w-auto">
            <div className="px-4 py-2.5 rounded-xl bg-white border border-dashed border-amber-400 font-mono text-sm font-black text-fazenda-dark flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center">
              <span>{fidelidadeConfig.codigo_aniversario}</span>
              <button
                onClick={copiarCupom}
                className="text-[11px] text-fazenda font-bold hover:underline"
              >
                {copiado ? '✓ Copiado' : 'Copiar'}
              </button>
            </div>

            <button
              onClick={() => setAbaAtiva('loja')}
              className="w-full sm:w-auto px-5 py-2.5 bg-fazenda-dark hover:bg-fazenda text-creme-100 font-black text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-queijo" />
              <span>Usar na Reserva</span>
            </button>
          </div>
        </div>
      )}

      {/* Como Funciona o Cartão Fidelidade */}
      <div className="grid md:grid-cols-3 gap-6 pt-2">
        <div className="bg-white p-5 rounded-2xl border border-amber-200/60 shadow-sm space-y-2">
          <CheckCircle2 className="w-5 h-5 text-pasto" />
          <h4 className="font-editorial text-base font-bold text-fazenda-dark">
            Sem papel, 100% digital
          </h4>
          <p className="text-xs text-fazenda-light">
            Seus selos ficam vinculados ao seu WhatsApp cadastrado, sem risco de perder cartões de papel.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-amber-200/60 shadow-sm space-y-2">
          <CheckCircle2 className="w-5 h-5 text-pasto" />
          <h4 className="font-editorial text-base font-bold text-fazenda-dark">
            Válido em qualquer parada
          </h4>
          <p className="text-xs text-fazenda-light">
            Compre na Tijuca, Leblon ou Copacabana: todas as paradas móveis acumulam no mesmo cartão.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-amber-200/60 shadow-sm space-y-2">
          <CheckCircle2 className="w-5 h-5 text-pasto" />
          <h4 className="font-editorial text-base font-bold text-fazenda-dark">
            Presente no aniversário
          </h4>
          <p className="text-xs text-fazenda-light">
            No mês do seu aniversário, você ganha brinde ou cupom de 15% OFF liberado automaticamente.
          </p>
        </div>
      </div>

    </div>
  );
}
