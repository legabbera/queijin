import React from 'react';
import { useQueijin } from '../../context/QueijinContext';
import { 
  MapPin, 
  Clock, 
  ArrowRight, 
  ShoppingBag, 
  Award, 
  Sparkles, 
  CheckCircle, 
  Truck, 
  MessageCircle, 
  ShieldCheck,
  Heart
} from 'lucide-react';

export default function HomePage() {
  const { 
    bairroSelecionado, 
    setAbaAtiva, 
    produtos, 
    adicionarAoCarrinho, 
    fidelidadeConfig,
    clienteAtual
  } = useQueijin();

  const produtosDestaque = produtos.filter(p => p.destaque).slice(0, 4);

  return (
    <div className="space-y-16 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-6 pb-12 sm:py-16">
        {/* Efeito sutil de iluminação */}
        <div className="absolute top-0 right-1/4 -z-10 w-96 h-96 bg-queijo/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 -z-10 w-80 h-80 bg-amber-200/20 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Texto Principal */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 border border-amber-200/70 text-fazenda text-xs font-bold shadow-sm">
                <span className="text-sm">🧀</span>
                <span>Laticínios Frescos da Canastra & Mantiqueira</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-extrabold text-fazenda-dark tracking-tight leading-[1.12]">
                O sabor autêntico de Minas na porta do seu bairro.
              </h1>

              <p className="text-base sm:text-lg text-fazenda-light/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Nossa van itinerante leva queijos artesanais curados, manteiga de garrafa e doces de tacho direto dos produtores familiares até você. Reserve seu lote com antecedência e garanta frescor absoluto.
              </p>

              {/* Card da Próxima Parada (Ticker em Tempo Real) */}
              <div className="bg-white/90 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-amber-200/80 shadow-artesanal max-w-xl mx-auto lg:mx-0 text-left">
                <div className="flex items-center justify-between pb-3 border-b border-fazenda/10">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pasto opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pasto"></span>
                    </span>
                    <span className="text-xs font-black uppercase tracking-wider text-pasto-dark">
                      Próxima Parada Confirmada
                    </span>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-queijo/20 text-fazenda-dark">
                    {bairroSelecionado.dia_semana}
                  </span>
                </div>

                <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-editorial text-xl font-bold text-fazenda-dark flex items-center gap-1.5">
                      <MapPin className="w-5 h-5 text-queijo" /> {bairroSelecionado.bairro}
                    </h3>
                    <p className="text-xs text-fazenda-light line-clamp-1 mt-0.5">
                      {bairroSelecionado.ponto_referencia}
                    </p>
                    <div className="flex items-center gap-3 mt-1.5 text-[11px] text-fazenda font-medium">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-queijo" /> {bairroSelecionado.horario_inicio} às {bairroSelecionado.horario_fim}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-pasto-dark font-bold">
                        <Truck className="w-3.5 h-3.5" /> Delivery Local: R$ {bairroSelecionado.taxa_delivery.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setAbaAtiva('loja')}
                    className="self-start sm:self-center px-4 py-2.5 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 flex-shrink-0"
                  >
                    <span>Reservar Aqui</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Botões de Ação Duplos */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => setAbaAtiva('loja')}
                  className="px-6 py-3.5 bg-gradient-to-r from-queijo to-queijo-dark hover:from-queijo-light hover:to-queijo text-fazenda-dark font-black text-sm rounded-2xl shadow-artesanal flex items-center gap-2 transition-all active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Cardápio & Reserva por Bairro</span>
                </button>

                <a
                  href={`https://wa.me/${fidelidadeConfig.whatsapp_atendimento}?text=${encodeURIComponent('Olá! Gostaria de saber mais sobre as paradas da unidade móvel Queijin no meu bairro.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3.5 bg-white hover:bg-creme-200 text-fazenda-dark font-bold text-sm rounded-2xl border border-amber-200 shadow-sm flex items-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-pasto" />
                  <span>Atendimento WhatsApp</span>
                </a>
              </div>

              {/* Badges de Confiança */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-fazenda/10 max-w-lg mx-auto lg:mx-0 text-left">
                <div className="flex items-center gap-1.5 text-xs text-fazenda-dark">
                  <CheckCircle className="w-4 h-4 text-pasto flex-shrink-0" />
                  <span className="font-semibold text-[11px]">Leite Cru & Gado a Pasto</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-fazenda-dark">
                  <CheckCircle className="w-4 h-4 text-pasto flex-shrink-0" />
                  <span className="font-semibold text-[11px]">Lotes Limitados Semanais</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-fazenda-dark">
                  <CheckCircle className="w-4 h-4 text-pasto flex-shrink-0" />
                  <span className="font-semibold text-[11px]">Cartão Fidelidade 10 Selos</span>
                </div>
              </div>
            </div>

            {/* Imagem / Card Visual Artesanal */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Moldura de Café da Manhã com Queijos */}
                <div className="bg-gradient-to-br from-amber-100 via-creme-200 to-amber-200/50 rounded-3xl p-6 sm:p-8 border border-amber-300/80 shadow-artesanal-lg relative overflow-hidden">
                  
                  <div className="text-center py-6">
                    <img 
                      src="/logo-queijin.png" 
                      alt="Queijo Canastra Tradicional" 
                      className="w-44 h-44 sm:w-52 sm:h-52 object-contain mx-auto drop-shadow-xl animate-pulse-subtle select-none" 
                    />
                    <h3 className="font-editorial text-2xl font-bold text-fazenda-dark mt-4">
                      Queijo Canastra Real
                    </h3>
                    <p className="text-xs text-fazenda font-medium mt-1">
                      Maturado em tábuas de cedro por 60 dias
                    </p>
                    <div className="inline-block mt-3 px-3 py-1 bg-amber-300/50 rounded-full text-xs font-black text-fazenda-dark border border-amber-400/40">
                      R$ 78,00 / Peça ~1kg
                    </div>
                  </div>

                  {/* Floating Badges */}
                  <div className="absolute -top-3 -right-3 bg-white p-3 rounded-2xl shadow-lg border border-amber-200 flex items-center gap-2">
                    <Award className="w-5 h-5 text-queijo" />
                    <div>
                      <p className="text-[10px] text-fazenda-light font-bold uppercase">Medalha de Ouro</p>
                      <p className="text-xs font-black text-fazenda-dark">Queijo Brasil</p>
                    </div>
                  </div>

                  <div className="absolute -bottom-3 -left-3 bg-white p-3 rounded-2xl shadow-lg border border-amber-200 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                    <div>
                      <p className="text-[10px] text-fazenda-light font-bold uppercase">Avaliação Clientes</p>
                      <p className="text-xs font-black text-fazenda-dark">4.9 / 5.0 (340+)</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FLUXO EM 3 PASSOS (COMO FUNCIONA) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-black uppercase tracking-widest text-queijo-dark">
            Simples, Rápido e Sem Fila
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-extrabold text-fazenda-dark mt-1">
            Como funciona a reserva no Queijin?
          </h2>
          <p className="text-xs sm:text-sm text-fazenda-light mt-2">
            Garantimos que o lote artesanal reservado estará te esperando, fresco e embalado com cuidado.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-amber-200/60 shadow-sm relative group hover:border-queijo transition-all">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-fazenda-dark flex items-center justify-center font-black text-lg mb-4 shadow-sm group-hover:scale-110 transition-transform">
              1
            </div>
            <h3 className="font-editorial text-xl font-bold text-fazenda-dark mb-2">
              Escolha seu Bairro & Data
            </h3>
            <p className="text-xs text-fazenda-light leading-relaxed">
              Consulte os dias e horários da nossa unidade móvel em Tijuca, Copacabana, Leblon, Barra e Botafogo.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-amber-200/60 shadow-sm relative group hover:border-queijo transition-all">
            <div className="w-12 h-12 rounded-2xl bg-queijo text-fazenda-dark flex items-center justify-center font-black text-lg mb-4 shadow-sm group-hover:scale-110 transition-transform">
              2
            </div>
            <h3 className="font-editorial text-xl font-bold text-fazenda-dark mb-2">
              Monte sua Cesta Artesanal
            </h3>
            <p className="text-xs text-fazenda-light leading-relaxed">
              Selecione queijos de corte, manteigas douradas de garrafa e doces de leite de produtores premiados de Minas.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-amber-200/60 shadow-sm relative group hover:border-queijo transition-all">
            <div className="w-12 h-12 rounded-2xl bg-pasto text-white flex items-center justify-center font-black text-lg mb-4 shadow-sm group-hover:scale-110 transition-transform">
              3
            </div>
            <h3 className="font-editorial text-xl font-bold text-fazenda-dark mb-2">
              Retire na Van ou Delivery Local
            </h3>
            <p className="text-xs text-fazenda-light leading-relaxed">
              Pegue no ponto de encontro da van sem filas ou opte pelo delivery expresso no seu endereço no bairro.
            </p>
          </div>
        </div>
      </section>

      {/* VITRINE DOS MAIS VENDIDOS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-queijo-dark">
              Lotes Mais Procurados
            </span>
            <h2 className="font-editorial text-3xl font-extrabold text-fazenda-dark mt-1">
              Destaques do Produtor
            </h2>
          </div>
          <button
            onClick={() => setAbaAtiva('loja')}
            className="text-xs font-bold text-fazenda hover:text-queijo-dark flex items-center gap-1 transition-colors self-start"
          >
            <span>Ver Cardápio Completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {produtosDestaque.map(prod => (
            <div 
              key={prod.id}
              className="bg-white rounded-3xl border border-amber-200/70 p-5 shadow-sm hover:shadow-artesanal transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative bg-creme-100 rounded-2xl h-40 flex items-center justify-center text-6xl border border-amber-200/40 group-hover:scale-105 transition-transform">
                  <span>{prod.imagem}</span>
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-white/90 backdrop-blur-sm rounded-md text-[10px] font-black text-fazenda uppercase tracking-wider border border-amber-200">
                    {prod.classe}
                  </span>
                  {prod.alerta_validade && (
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-amber-500 text-white rounded-md text-[9px] font-black uppercase">
                      Lote Fresco
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <h4 className="font-editorial text-base font-bold text-fazenda-dark line-clamp-1">
                    {prod.nome}
                  </h4>
                  <p className="text-[11px] text-fazenda-light line-clamp-2 mt-1 leading-snug">
                    {prod.descricao}
                  </p>
                  <p className="text-[10px] text-fazenda-light font-bold mt-2">
                    📦 {prod.peso_label} • Lote: <span className="font-mono text-fazenda">{prod.lote}</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-fazenda/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-fazenda-light block">Preço do Lote</span>
                  <span className="font-editorial text-lg font-black text-fazenda-dark">
                    R$ {prod.preco_tabela.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={() => adicionarAoCarrinho(prod, 1)}
                  className="px-3.5 py-2 bg-queijo hover:bg-queijo-dark text-fazenda-dark rounded-xl font-black text-xs shadow-sm flex items-center gap-1.5 transition-all active:scale-95"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Reservar</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BANNER CARTÃO FIDELIDADE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-fazenda-dark via-fazenda to-fazenda-dark rounded-3xl p-6 sm:p-10 text-creme-100 shadow-artesanal-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-queijo/10 rounded-full blur-2xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-3">
              <span className="px-3 py-1 rounded-full bg-queijo text-fazenda-dark font-black text-[10px] uppercase tracking-wider inline-flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Cartão Fidelidade Digital
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-creme-50">
                A cada {fidelidadeConfig.meta_compras} compras no seu bairro, ganhe um queijo especial grátis!
              </h3>
              <p className="text-xs sm:text-sm text-creme-200 max-w-xl">
                Seus selos são salvos digitalmente no seu celular. Você já possui <strong className="text-queijo font-black">{clienteAtual.selos_fidelidade}/{fidelidadeConfig.meta_compras} selos</strong> acumulados!
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <button
                onClick={() => setAbaAtiva('fidelidade')}
                className="px-6 py-3.5 bg-queijo hover:bg-queijo-light text-fazenda-dark font-black text-xs sm:text-sm rounded-2xl shadow-md transition-all flex items-center gap-2"
              >
                <span>Ver Meu Cartão de Selos</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
