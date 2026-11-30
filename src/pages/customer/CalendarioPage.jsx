import React from 'react';
import { useQueijin } from '../../context/QueijinContext';
import { MapPin, Clock, Truck, Calendar, ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';

export default function CalendarioPage() {
  const { bairros, setBairroId, setAbaAtiva, fidelidadeConfig } = useQueijin();

  const handleSelecionarBairro = (id) => {
    setBairroId(id);
    setAbaAtiva('loja');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10 pb-20">
      
      {/* Cabeçalho */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-black uppercase tracking-widest text-queijo-dark flex items-center justify-center gap-1.5">
          <Calendar className="w-4 h-4" /> Rotas Semanais da Unidade Móvel
        </span>
        <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-fazenda-dark">
          Calendário de Paradas nos Bairros
        </h1>
        <p className="text-xs sm:text-sm text-fazenda-light">
          Nossa van estaciona semanalmente nos pontos tradicionais para entrega das reservas antecipadas e atendimento local.
        </p>
      </div>

      {/* Grid de Paradas */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bairros.map(b => (
          <div
            key={b.id}
            className={`bg-white rounded-3xl p-6 border shadow-sm transition-all flex flex-col justify-between relative overflow-hidden ${
              b.status === 'hoje'
                ? 'border-queijo ring-2 ring-queijo/40 shadow-artesanal'
                : 'border-amber-200/70 hover:border-queijo'
            }`}
          >
            {b.status === 'hoje' && (
              <div className="absolute top-0 right-0 bg-queijo text-fazenda-dark font-black text-[10px] px-3 py-1 rounded-bl-xl uppercase tracking-wider shadow-sm">
                Hoje na sua Região!
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-amber-100 text-fazenda uppercase tracking-wider">
                  {b.dia_semana}
                </span>
                <span className="text-xs font-semibold text-fazenda-light">
                  {b.data_parada.split('-').reverse().slice(0, 2).join('/')}
                </span>
              </div>

              <h3 className="font-editorial text-2xl font-bold text-fazenda-dark mb-2">
                {b.bairro}
              </h3>

              <div className="space-y-2.5 text-xs text-fazenda-dark pt-1">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-queijo flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Ponto de Estacionamento:</span>
                    <span className="text-fazenda-light">{b.ponto_referencia}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-queijo flex-shrink-0" />
                  <div>
                    <span className="font-bold">Horário de Atendimento:</span>{' '}
                    <span className="text-fazenda-light">{b.horario_inicio} às {b.horario_fim}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-pasto flex-shrink-0" />
                  <div>
                    <span className="font-bold">Taxa de Delivery Local:</span>{' '}
                    <span className="font-bold text-pasto-dark">R$ {b.taxa_delivery.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-fazenda/10">
              <button
                onClick={() => handleSelecionarBairro(b.id)}
                className="w-full py-2.5 px-4 bg-creme-100 hover:bg-queijo text-fazenda-dark font-black text-xs rounded-xl border border-amber-200 transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Reservar para {b.bairro}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Caixa de Sugestão de Bairro ou Condomínio */}
      <div className="bg-gradient-to-r from-amber-100 via-creme-200 to-amber-100 rounded-3xl p-6 sm:p-8 border border-amber-300 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <h3 className="font-editorial text-xl sm:text-2xl font-bold text-fazenda-dark">
            Quer a van do Queijin no seu condomínio ou rua?
          </h3>
          <p className="text-xs sm:text-sm text-fazenda-light max-w-xl">
            Avaliamos paradas especiais para grupos de moradores e condomínios fechados a partir de 15 pedidos confirmados.
          </p>
        </div>

        <a
          href={`https://wa.me/${fidelidadeConfig.whatsapp_atendimento}?text=${encodeURIComponent('Olá! Gostaria de sugerir uma parada da van móvel Queijin no meu condomínio/bairro.')}`}
          target="_blank"
          rel="noreferrer"
          className="px-5 py-3 bg-fazenda-dark hover:bg-fazenda text-creme-100 rounded-2xl font-bold text-xs flex items-center gap-2 flex-shrink-0 shadow-md transition-all"
        >
          <MessageCircle className="w-4 h-4 text-queijo" />
          <span>Sugerir Nova Rota</span>
        </a>
      </div>

    </div>
  );
}
