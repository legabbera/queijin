import React from 'react';
import { useQueijin } from '../../context/QueijinContext';
import { ShieldCheck, Heart, Sparkles, Droplets, Sun, Award, ArrowRight } from 'lucide-react';

export default function BeneficiosPage() {
  const { setAbaAtiva } = useQueijin();

  const pilares = [
    {
      emoji: '🌾',
      titulo: 'Leite Cru & Gado a Pasto',
      subtitulo: 'Nutrientes preservados e vacas livres',
      descricao: 'O queijo artesanal autêntico é produzido com leite cru imediatamente após a ordenha, preservando a microbiota viva do terroir que nenhum leite industrializado pasteurizado consegue reproduzir.'
    },
    {
      emoji: '🦠',
      titulo: 'Probióticos Naturais & Digestão Leve',
      subtitulo: 'Fermentação lenta tradicional',
      descricao: 'Durante os 21 a 60 dias de cura natural, as bactérias lácticas quebram quase toda a lactose em ácido láctico, tornando os queijos curados muito mais fáceis de digerir até mesmo para pessoas com sensibilidade à lactose.'
    },
    {
      emoji: '🪵',
      titulo: 'Maturação em Tábuas de Cedro',
      subtitulo: 'Cuidado manual diário',
      descricao: 'Cada peça de queijo da Canastra é virada e lavada à mão todos os dias pelos mestres queijeiros, desenvolvendo a tradicional casca amarelada e o sabor aromático com notas de castanhas e manteiga.'
    },
    {
      emoji: '👨‍🌾',
      titulo: 'Agricultura Familiar e Tradição',
      subtitulo: 'Impacto direto no pequeno produtor',
      descricao: 'Ao reservar no Queijin, seu pagamento remunera com dignidade e justiça famílias de produtores de Minas Gerais, valorizando saberes tombados como Patrimônio Cultural Imaterial pelo IPHAN.'
    }
  ];

  const dicasConservacao = [
    {
      titulo: 'Embalagem e Respiração',
      texto: 'Ao receber, retire do plástico e guarde em queijeira ou envolto em papel manteiga/morfim para o queijo respirar.'
    },
    {
      titulo: 'Temperatura Ideal',
      texto: 'Em locais frescos até 22°C, pode ser mantido fora da geladeira na tábua. Em dias quentes, guarde na gaveta de legumes e tire 30 min antes de servir.'
    },
    {
      titulo: 'A Casquinha é Comestível?',
      texto: 'Sim! A casca dos queijos da Canastra e Mantiqueira é 100% natural, fruto da cura e da lavagem artesanal, concentrando um sabor incrível.'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-12 pb-20">
      
      {/* Topo Educativo */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-black uppercase tracking-widest text-queijo-dark flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" /> Saberes da Serra da Canastra
        </span>
        <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-fazenda-dark">
          Por que escolher o Laticínio Artesanal?
        </h1>
        <p className="text-xs sm:text-sm text-fazenda-light">
          Entenda a diferença entre o queijo de verdade e o industrial ultraprocessado, e descubra o valor da fermentação natural.
        </p>
      </div>

      {/* Grid dos 4 Pilares */}
      <div className="grid md:grid-cols-2 gap-6">
        {pilares.map((p, i) => (
          <div 
            key={i}
            className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/70 shadow-sm hover:shadow-artesanal transition-all space-y-3"
          >
            <div className="w-14 h-14 rounded-2xl bg-amber-100/70 text-3xl flex items-center justify-center shadow-sm">
              {p.emoji}
            </div>
            <div>
              <h3 className="font-editorial text-xl font-bold text-fazenda-dark">
                {p.titulo}
              </h3>
              <p className="text-xs font-bold text-queijo-dark mt-0.5">
                {p.subtitulo}
              </p>
            </div>
            <p className="text-xs text-fazenda-light leading-relaxed">
              {p.descricao}
            </p>
          </div>
        ))}
      </div>

      {/* Guia de Conservação & Cura */}
      <div className="bg-gradient-to-br from-amber-100/80 via-creme-100 to-amber-200/40 rounded-3xl p-6 sm:p-10 border border-amber-300/80 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-queijo text-fazenda-dark flex items-center justify-center font-bold text-2xl shadow-sm">
            🧀
          </div>
          <div>
            <h3 className="font-editorial text-2xl font-bold text-fazenda-dark">
              Guia Prático de Conservação na sua Casa
            </h3>
            <p className="text-xs text-fazenda">
              Como manter seu queijo artesanal sempre no ponto perfeito de maciez e aroma.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {dicasConservacao.map((dica, index) => (
            <div key={index} className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-amber-200 space-y-1.5">
              <span className="text-[10px] font-black uppercase text-fazenda tracking-wider block">
                Dica #{index + 1}
              </span>
              <h4 className="font-editorial text-base font-bold text-fazenda-dark">
                {dica.titulo}
              </h4>
              <p className="text-xs text-fazenda-light leading-relaxed">
                {dica.texto}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <button
            onClick={() => setAbaAtiva('loja')}
            className="px-6 py-3 bg-fazenda-dark hover:bg-fazenda text-creme-100 font-black text-xs rounded-2xl shadow-md transition-all inline-flex items-center gap-2"
          >
            <span>Experimentar os Lotes Artesanais</span>
            <ArrowRight className="w-4 h-4 text-queijo" />
          </button>
        </div>
      </div>

    </div>
  );
}
