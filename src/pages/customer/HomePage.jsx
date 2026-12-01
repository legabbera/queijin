import React, { useState, useEffect } from 'react';
import { useQueijin } from '../../context/QueijinContext';
import {
  MapPin,
  Clock,
  ArrowRight,
  ShoppingBag,
  Award,
  CheckCircle,
  Truck,
  MessageCircle,
  Heart,
  ChevronLeft,
  ChevronRight,
  Flame,
  Sparkles
} from 'lucide-react';

// 3 Imagens de fundo da Hero (Crossfade a cada 3 segundos)
const HERO_SLIDES = [
  {
    src: '/images/hero-1.jpg',
    alt: 'Pão macio com manteiga cremosa artesanal da fazenda',
    caption: 'Manteiga fresca de fazenda'
  },
  {
    src: '/images/hero-2.jpg',
    alt: 'Pão rústico artesanal com fatia de manteiga mineira',
    caption: 'Tradição na mesa do café'
  },
  {
    src: '/images/hero-3.jpg',
    alt: 'Queijo Minas frescal artesanal cortado com tomates e ervas frescas',
    caption: 'Queijos frescos direto do produtor'
  }
];

// 3 Imagens do Carrossel de Produtos em Destaque / Oferta (Coluna Direita)
const DESTAQUES_CARROSSEL = [
  {
    id: 'dest-1',
    imagem: '/images/destaque-1.jpg',
    badge: 'OFERTA DA SEMANA',
    badgeCor: 'bg-red-600 text-white',
    titulo: 'Geleia Artesanal de Cupuaçu',
    subtitulo: 'Linha Amazônia • 150g • Perfeita com pão rústico e queijo fresco',
    preco: 'R$ 28,00',
    tagDetalhe: 'Café da Manhã Especial',
    avaliacao: '4.9 / 5.0 (340+)'
  },
  {
    id: 'dest-2',
    imagem: '/images/destaque-2.jpg',
    badge: 'MAIS PEDIDO',
    badgeCor: 'bg-queijo text-fazenda-dark',
    titulo: 'Queijo Artesanal de Corte',
    subtitulo: 'Textura macia e sabor amanteigado • Frescor garantido no lote do dia',
    preco: 'R$ 42,00',
    tagDetalhe: 'Lote Fresco da Semana',
    avaliacao: '5.0 / 5.0 (210+)'
  },
  {
    id: 'dest-3',
    imagem: '/images/destaque-3.jpg',
    badge: 'SELEÇÃO DO PRODUTOR',
    badgeCor: 'bg-fazenda-dark text-queijo',
    titulo: 'Tábua de Queijos Curados',
    subtitulo: 'Seleção nobre de queijos maturados de Minas para harmonizar em casa',
    preco: 'R$ 78,00',
    tagDetalhe: 'Peça ~1kg • Edição Limitada',
    avaliacao: '4.9 / 5.0 (185+)'
  }
];

export default function HomePage() {
  const {
    bairroSelecionado,
    setAbaAtiva,
    produtos,
    adicionarAoCarrinho,
    fidelidadeConfig,
    clienteAtual
  } = useQueijin();

  const [heroIndex, setHeroIndex] = useState(0);
  const [destaqueIndex, setDestaqueIndex] = useState(0);
  const [pausarCarrossel, setPausarCarrossel] = useState(false);

  const produtosDestaque = produtos.filter(p => p.destaque).slice(0, 4);

  // Crossfade da Hero a cada 3 segundos (3000ms)
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Carrossel de 3 imagens da Seção de Destaque (4s, pausa ao passar o mouse)
  useEffect(() => {
    if (pausarCarrossel) return;
    const timer = setInterval(() => {
      setDestaqueIndex((prev) => (prev + 1) % DESTAQUES_CARROSSEL.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [pausarCarrossel]);

  const irParaAnteriorDestaque = () => {
    setDestaqueIndex((prev) => (prev - 1 + DESTAQUES_CARROSSEL.length) % DESTAQUES_CARROSSEL.length);
  };

  const irParaProximoDestaque = () => {
    setDestaqueIndex((prev) => (prev + 1) % DESTAQUES_CARROSSEL.length);
  };

  const slideDestaqueAtual = DESTAQUES_CARROSSEL[destaqueIndex];

  return (
    <div className="pb-16 font-sans">

      {/* ===================================================================== */}
      {/* 1. HERO CROSSFADE BACKGROUND (3 IMAGENS - 3 SEGUNDOS) + LEITURA EM F  */}
      {/* ===================================================================== */}
      <section className="relative overflow-hidden min-h-[470px] sm:min-h-[540px] lg:min-h-[580px] flex items-center">
        {/* Camada das 3 imagens com efeito Crossfade suave */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            aria-hidden={idx !== heroIndex}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === heroIndex ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className={`w-full h-full object-cover object-center transition-transform duration-[3500ms] ease-out ${
                idx === heroIndex ? 'scale-105' : 'scale-100'
              }`}
            />
          </div>
        ))}

        {/* Overlay duplo calibrado: destaca o texto em padrão F e preserva o apetite das imagens */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#1F0C03]/90 via-[#2E1305]/72 to-[#1F0C03]/30" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#1F0C03]/75 via-transparent to-[#1F0C03]/35" />

        {/* Conteúdo da Hero estruturado em Padrão de Leitura F (Montserrat) */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-2xl text-left space-y-5 sm:space-y-6">

            {/* Barra Superior do F — Selo de Origem */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-queijo/20 backdrop-blur-md border border-queijo/50 text-queijo-light text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-queijo" />
              <span>Laticínios Frescos da Canastra &amp; Mantiqueira</span>
            </div>

            {/* 1ª Linha Horizontal do F — Headline Montserrat com palavras-chave destacadas */}
            <h1 className="font-editorial text-3xl sm:text-5xl lg:text-[54px] font-medium text-white tracking-tight leading-[1.12] drop-shadow-md">
              O sabor{' '}
              <span className="font-black text-queijo">AUTÊNTICO DE MINAS</span>{' '}
              na porta do{' '}
              <span className="font-black text-white underline decoration-queijo decoration-4 underline-offset-4">
                seu bairro.
              </span>
            </h1>

            {/* 2ª Linha Horizontal do F — Subtítulo escaneável */}
            <p className="text-sm sm:text-lg text-creme-100/90 max-w-xl leading-relaxed font-normal drop-shadow">
              Nossa unidade móvel leva{' '}
              <strong className="font-extrabold text-white">queijos artesanais</strong>,{' '}
              <strong className="font-extrabold text-queijo-light">manteigas frescas de fazenda</strong> e{' '}
              <strong className="font-extrabold text-white">doces de tacho</strong> direto dos produtores familiares até você — com{' '}
              <strong className="font-extrabold text-queijo">frescor absoluto</strong>.
            </p>

            {/* Haste Vertical Esquerda do F — Ação imediata e gatilhos rápidos */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#secao-destaque"
                className="px-6 py-3.5 bg-queijo hover:bg-amber-400 text-fazenda-dark font-black text-xs sm:text-sm uppercase tracking-wide rounded-2xl shadow-xl flex items-center gap-2 transition-all active:scale-95"
              >
                <Flame className="w-4 h-4" />
                <span>Ver Parada &amp; Ofertas</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => setAbaAtiva('loja')}
                className="px-5 py-3.5 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-bold text-xs sm:text-sm rounded-2xl border border-white/30 shadow-lg flex items-center gap-2 transition-all"
              >
                <ShoppingBag className="w-4 h-4 text-queijo" />
                <span>Abrir Cardápio</span>
              </button>
            </div>

            {/* Pontos rápidos de escaneamento na base esquerda */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-creme-100/90">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <CheckCircle className="w-4 h-4 text-queijo" />
                <strong className="text-white">Lotes Frescos</strong> da Semana
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <CheckCircle className="w-4 h-4 text-queijo" />
                <strong className="text-white">Retirada na Van</strong> ou Delivery
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <CheckCircle className="w-4 h-4 text-queijo" />
                <strong className="text-white">Reserva Garantida</strong> sem fila
              </span>
            </div>
          </div>
        </div>

        {/* Indicadores discretos do Slideshow (3s) */}
        <div className="absolute bottom-5 right-4 sm:right-8 z-20 flex items-center gap-2 bg-black/35 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              onClick={() => setHeroIndex(idx)}
              aria-label={`Ver imagem ${idx + 1}: ${slide.caption}`}
              className={`h-2 rounded-full transition-all duration-500 ${
                idx === heroIndex ? 'w-7 bg-queijo' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. SEÇÃO DE DESTAQUE EM 2 COLUNAS (COR DE DESTAQUE + IMAGEM 01 & 02)  */}
      {/* ===================================================================== */}
      <section
        id="secao-destaque"
        className="relative overflow-hidden bg-gradient-to-br from-[#FDE68A] via-[#FEF3C7] to-[#FBBF24]/45 border-y-2 border-amber-400/70 py-12 sm:py-16 shadow-inner"
      >
        {/* Brilho decorativo de destaque */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-queijo/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          {/* Cabeçalho da Seção de Destaque (Leitura em F) */}
          <div className="max-w-3xl text-left mb-8 sm:mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fazenda-dark text-queijo text-[11px] font-extrabold uppercase tracking-widest shadow-sm">
              <Flame className="w-3.5 h-3.5" />
              Destaque da Semana &amp; Agenda no Bairro
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-fazenda-dark mt-3 leading-tight">
              Garanta sua <strong className="font-black text-fazenda">RESERVA ANTECIPADA</strong> e aproveite nossas{' '}
              <strong className="font-black text-amber-800 underline decoration-queijo decoration-4 underline-offset-4">
                OFERTAS EM DESTAQUE
              </strong>
            </h2>
          </div>

          {/* Grid de 2 Colunas: Esquerda (Imagem 01) | Direita (Imagem 02 em Carrossel de 3 imagens) */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* COLUNA ESQUERDA (Imagem 01): Próxima Parada + Botões Duplos + Selos de Confiança */}
            <div className="lg:col-span-7 space-y-5 text-left">
              {/* Card da Próxima Parada Confirmada */}
              <div className="bg-white p-5 sm:p-6 rounded-3xl border-2 border-amber-300 shadow-artesanal-lg">
                <div className="flex items-center justify-between pb-3.5 border-b border-fazenda/10">
                  <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pasto opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-pasto"></span>
                    </span>
                    <span className="text-xs font-black uppercase tracking-wider text-pasto-dark">
                      Próxima Parada Confirmada
                    </span>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-amber-100 text-fazenda-dark border border-amber-200">
                    {bairroSelecionado.dia_semana}
                  </span>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-editorial text-2xl font-black text-fazenda-dark flex items-center gap-1.5">
                      <MapPin className="w-5 h-5 text-queijo flex-shrink-0" />
                      {bairroSelecionado.bairro}
                    </h3>
                    <p className="text-xs sm:text-sm text-fazenda-light font-medium mt-1">
                      {bairroSelecionado.ponto_referencia}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-fazenda font-semibold">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-queijo" />
                        <strong>{bairroSelecionado.horario_inicio} às {bairroSelecionado.horario_fim}</strong>
                      </span>
                      <span className="text-amber-400">•</span>
                      <span className="flex items-center gap-1 text-pasto-dark font-extrabold">
                        <Truck className="w-4 h-4" />
                        Delivery Local: R$ {bairroSelecionado.taxa_delivery.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setAbaAtiva('loja')}
                    className="self-start sm:self-center px-5 py-3 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-black text-xs sm:text-sm rounded-2xl shadow-md transition-all flex items-center gap-1.5 flex-shrink-0 active:scale-95"
                  >
                    <span>Reservar Aqui</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Botões de Ação Duplos */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setAbaAtiva('loja')}
                  className="flex-1 sm:flex-none px-6 py-4 bg-gradient-to-r from-queijo-dark to-queijo hover:from-fazenda hover:to-queijo-dark text-white font-black text-xs sm:text-sm rounded-2xl shadow-artesanal flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Cardápio &amp; Reserva por Bairro</span>
                </button>

                <a
                  href={`https://wa.me/${fidelidadeConfig.whatsapp_atendimento}?text=${encodeURIComponent('Olá! Gostaria de saber mais sobre as paradas da unidade móvel Queijin no meu bairro.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-none px-5 py-4 bg-white hover:bg-creme-50 text-fazenda-dark font-extrabold text-xs sm:text-sm rounded-2xl border-2 border-amber-300 shadow-sm flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-pasto" />
                  <span>Atendimento WhatsApp</span>
                </a>
              </div>

              {/* 3 Selos de Confiança */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-fazenda/15">
                <div className="flex items-center gap-2 bg-white/75 px-3 py-2.5 rounded-xl border border-amber-200/80">
                  <CheckCircle className="w-4 h-4 text-pasto flex-shrink-0" />
                  <span className="font-bold text-xs text-fazenda-dark">Leite Cru &amp; Gado a Pasto</span>
                </div>
                <div className="flex items-center gap-2 bg-white/75 px-3 py-2.5 rounded-xl border border-amber-200/80">
                  <CheckCircle className="w-4 h-4 text-pasto flex-shrink-0" />
                  <span className="font-bold text-xs text-fazenda-dark">Lotes Limitados Semanais</span>
                </div>
                <div className="flex items-center gap-2 bg-white/75 px-3 py-2.5 rounded-xl border border-amber-200/80">
                  <CheckCircle className="w-4 h-4 text-pasto flex-shrink-0" />
                  <span className="font-bold text-xs text-fazenda-dark">Cartão Fidelidade 10 Selos</span>
                </div>
              </div>
            </div>

            {/* COLUNA DIREITA (Imagem 02): Carrossel de 3 Imagens de Produtos em Destaque / Oferta */}
            <div
              className="lg:col-span-5"
              onMouseEnter={() => setPausarCarrossel(true)}
              onMouseLeave={() => setPausarCarrossel(false)}
            >
              <div className="relative bg-white rounded-3xl border-2 border-amber-400 shadow-artesanal-lg overflow-hidden">
                {/* Área da Foto do Carrossel */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-fazenda-dark">
                  {DESTAQUES_CARROSSEL.map((item, idx) => (
                    <img
                      key={item.id}
                      src={item.imagem}
                      alt={item.titulo}
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
                        idx === destaqueIndex
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-105 pointer-events-none'
                      }`}
                    />
                  ))}

                  {/* Gradiente sutil na base da foto */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25 pointer-events-none" />

                  {/* Selo de Destaque / Oferta no topo direito */}
                  <div className="absolute top-3.5 right-3.5 z-10">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg ${slideDestaqueAtual.badgeCor}`}>
                      <Award className="w-3.5 h-3.5" />
                      {slideDestaqueAtual.badge}
                    </span>
                  </div>

                  {/* Contador do Carrossel no topo esquerdo */}
                  <div className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md text-white text-[10px] font-bold">
                    {destaqueIndex + 1} / {DESTAQUES_CARROSSEL.length}
                  </div>

                  {/* Setas de navegação do Carrossel */}
                  <button
                    type="button"
                    onClick={irParaAnteriorDestaque}
                    aria-label="Produto em destaque anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-fazenda-dark shadow-md flex items-center justify-center transition-all active:scale-90"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={irParaProximoDestaque}
                    aria-label="Próximo produto em destaque"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-fazenda-dark shadow-md flex items-center justify-center transition-all active:scale-90"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Selo de Avaliação na base esquerda da imagem */}
                  <div className="absolute bottom-3 left-3.5 z-10 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-md flex items-center gap-2">
                    <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                    <div>
                      <p className="text-[9px] text-fazenda-light font-bold uppercase leading-none">Avaliação Clientes</p>
                      <p className="text-[11px] font-black text-fazenda-dark mt-0.5">{slideDestaqueAtual.avaliacao}</p>
                    </div>
                  </div>
                </div>

                {/* Informações do Produto em Destaque (Leitura em F) */}
                <div className="p-5 sm:p-6 bg-gradient-to-b from-white to-creme-50 text-left">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-queijo-dark">
                    {slideDestaqueAtual.tagDetalhe}
                  </span>
                  <h3 className="font-editorial text-xl sm:text-2xl font-black text-fazenda-dark mt-1 leading-tight">
                    {slideDestaqueAtual.titulo}
                  </h3>
                  <p className="text-xs text-fazenda-light font-medium mt-1.5 leading-relaxed min-h-[34px]">
                    {slideDestaqueAtual.subtitulo}
                  </p>

                  <div className="mt-4 pt-4 border-t border-amber-200/80 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-fazenda-light block">Valor Especial</span>
                      <span className="font-editorial text-2xl font-black text-fazenda-dark">
                        {slideDestaqueAtual.preco}
                      </span>
                    </div>

                    <button
                      onClick={() => setAbaAtiva('loja')}
                      className="px-4 py-2.5 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-black text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all active:scale-95"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Reservar Oferta</span>
                    </button>
                  </div>

                  {/* Bolinhas de navegação do Carrossel */}
                  <div className="flex items-center justify-center gap-2 mt-4">
                    {DESTAQUES_CARROSSEL.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setDestaqueIndex(idx)}
                        aria-label={`Ir para destaque ${idx + 1}: ${item.titulo}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === destaqueIndex
                            ? 'w-8 bg-queijo-dark'
                            : 'w-2.5 bg-amber-300 hover:bg-amber-400'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. FLUXO EM 3 PASSOS (COMO FUNCIONA) — LEITURA EM F                   */}
      {/* ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
        <div className="max-w-2xl text-left mb-10">
          <span className="text-xs font-black uppercase tracking-widest text-queijo-dark">
            Simples, Rápido e Sem Fila
          </span>
          <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-fazenda-dark mt-1.5 leading-tight">
            Como funciona a <strong className="font-black text-fazenda">RESERVA NO QUEIJIN?</strong>
          </h2>
          <p className="text-xs sm:text-sm text-fazenda-light mt-2 leading-relaxed">
            Garantimos que o seu <strong className="font-bold text-fazenda-dark">lote artesanal reservado</strong> estará te esperando, fresco e embalado com todo cuidado.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-amber-200/70 shadow-sm relative group hover:border-queijo transition-all text-left">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-fazenda-dark flex items-center justify-center font-black text-lg mb-4 shadow-sm group-hover:scale-110 transition-transform">
              1
            </div>
            <h3 className="font-editorial text-lg font-extrabold text-fazenda-dark mb-2">
              Escolha seu <span className="text-queijo-dark">Bairro &amp; Data</span>
            </h3>
            <p className="text-xs text-fazenda-light leading-relaxed">
              Consulte os dias e horários da nossa unidade móvel em <strong className="text-fazenda-dark">Tijuca, Copacabana, Leblon, Barra e Botafogo</strong>.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-amber-200/70 shadow-sm relative group hover:border-queijo transition-all text-left">
            <div className="w-12 h-12 rounded-2xl bg-queijo text-fazenda-dark flex items-center justify-center font-black text-lg mb-4 shadow-sm group-hover:scale-110 transition-transform">
              2
            </div>
            <h3 className="font-editorial text-lg font-extrabold text-fazenda-dark mb-2">
              Monte sua <span className="text-queijo-dark">Cesta Artesanal</span>
            </h3>
            <p className="text-xs text-fazenda-light leading-relaxed">
              Selecione <strong className="text-fazenda-dark">queijos de corte, manteigas douradas</strong> e doces de produtores premiados de Minas.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-amber-200/70 shadow-sm relative group hover:border-queijo transition-all text-left">
            <div className="w-12 h-12 rounded-2xl bg-pasto text-white flex items-center justify-center font-black text-lg mb-4 shadow-sm group-hover:scale-110 transition-transform">
              3
            </div>
            <h3 className="font-editorial text-lg font-extrabold text-fazenda-dark mb-2">
              Retire na Van ou <span className="text-pasto-dark">Delivery Local</span>
            </h3>
            <p className="text-xs text-fazenda-light leading-relaxed">
              Pegue no ponto de encontro da van <strong className="text-fazenda-dark">sem filas</strong> ou opte pelo delivery expresso no seu endereço.
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. VITRINE DOS MAIS VENDIDOS                                          */}
      {/* ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-queijo-dark">
              Lotes Mais Procurados
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-fazenda-dark mt-1.5">
              Destaques do <strong className="font-black text-fazenda">PRODUTOR</strong>
            </h2>
          </div>
          <button
            onClick={() => setAbaAtiva('loja')}
            className="text-xs font-extrabold text-fazenda hover:text-queijo-dark flex items-center gap-1 transition-colors self-start"
          >
            <span>Ver Cardápio Completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {produtosDestaque.map(prod => {
            const isFoto = typeof prod.imagem === 'string' && (prod.imagem.startsWith('/') || prod.imagem.startsWith('http'));
            return (
              <div
                key={prod.id}
                className="bg-white rounded-3xl border border-amber-200/70 p-5 shadow-sm hover:shadow-artesanal transition-all flex flex-col justify-between group text-left"
              >
                <div>
                  <div className="relative bg-creme-100 rounded-2xl h-44 overflow-hidden flex items-center justify-center text-6xl border border-amber-200/40">
                    {isFoto ? (
                      <img
                        src={prod.imagem}
                        alt={prod.nome}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <span className="group-hover:scale-105 transition-transform">{prod.imagem}</span>
                    )}
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-white/95 backdrop-blur-sm rounded-md text-[10px] font-black text-fazenda uppercase tracking-wider border border-amber-200">
                      {prod.classe}
                    </span>
                    {prod.alerta_validade && (
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-amber-500 text-white rounded-md text-[9px] font-black uppercase">
                        Lote Fresco
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <h4 className="font-editorial text-sm sm:text-base font-extrabold text-fazenda-dark line-clamp-1">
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
                    <span className="text-[10px] text-fazenda-light font-semibold block">Preço do Lote</span>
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
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. BANNER CARTÃO FIDELIDADE                                           */}
      {/* ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
        <div className="bg-gradient-to-r from-fazenda-dark via-fazenda to-fazenda-dark rounded-3xl p-6 sm:p-10 text-creme-100 shadow-artesanal-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-queijo/10 rounded-full blur-2xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10 text-left">
            <div className="lg:col-span-8 space-y-3">
              <span className="px-3 py-1 rounded-full bg-queijo text-fazenda-dark font-black text-[10px] uppercase tracking-wider inline-flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Cartão Fidelidade Digital
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-creme-50 leading-tight">
                A cada <strong className="font-black text-queijo">{fidelidadeConfig.meta_compras} compras</strong> no seu bairro, ganhe um{' '}
                <strong className="font-black text-white">QUEIJO ESPECIAL GRÁTIS!</strong>
              </h3>
              <p className="text-xs sm:text-sm text-creme-200 max-w-xl">
                Seus selos são salvos digitalmente no seu celular. Você já possui{' '}
                <strong className="text-queijo font-black">
                  {clienteAtual.selos_fidelidade}/{fidelidadeConfig.meta_compras} selos
                </strong>{' '}
                acumulados!
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <button
                onClick={() => setAbaAtiva('fidelidade')}
                className="px-6 py-3.5 bg-queijo hover:bg-amber-400 text-fazenda-dark font-black text-xs sm:text-sm rounded-2xl shadow-md transition-all flex items-center gap-2 active:scale-95"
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
