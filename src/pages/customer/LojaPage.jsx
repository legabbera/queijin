import React, { useState } from 'react';
import { useQueijin } from '../../context/QueijinContext';
import { 
  MapPin, 
  Truck, 
  Store, 
  ShoppingBag, 
  Search, 
  Filter, 
  Sparkles, 
  Clock, 
  Check, 
  Info, 
  AlertTriangle 
} from 'lucide-react';

export default function LojaPage() {
  const { 
    bairros, 
    bairroId, 
    setBairroId, 
    bairroSelecionado, 
    modalidade, 
    setModalidade, 
    produtos, 
    adicionarAoCarrinho,
    setCarrinhoAberto,
    totalItens
  } = useQueijin();

  const [categoriaAtiva, setCategoriaAtiva] = useState('Todas');
  const [busca, setBusca] = useState('');

  const categorias = ['Todas', 'Queijos', 'Manteigas', 'Laticinios & Doces'];

  const produtosFiltrados = produtos.filter(p => {
    const matchCat = categoriaAtiva === 'Todas' || p.classe === categoriaAtiva;
    const matchBusca = p.nome.toLowerCase().includes(busca.toLowerCase()) || 
                       p.descricao.toLowerCase().includes(busca.toLowerCase());
    return matchCat && matchBusca;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8 pb-20">
      
      {/* BARRA DE SELEÇÃO DE BAIRRO & MODALIDADE (OBRIGATÓRIO CONFORME ESPECIFICAÇÃO) */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-amber-200 shadow-artesanal space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Seletor de Bairro */}
          <div className="flex-1 space-y-1.5">
            <label className="text-xs font-black text-fazenda uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-queijo" /> Bairro da Parada & Data da Van:
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {bairros.map(b => (
                <button
                  key={b.id}
                  onClick={() => setBairroId(b.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    b.id === bairroId
                      ? 'bg-fazenda-dark text-white shadow-md ring-2 ring-queijo'
                      : 'bg-creme-100 text-fazenda-dark hover:bg-amber-100 border border-amber-200/50'
                  }`}
                >
                  <span>{b.bairro}</span>
                  <span className={`text-[10px] px-1 py-0.2 rounded font-black ${
                    b.id === bairroId ? 'bg-queijo text-fazenda-dark' : 'bg-amber-200/50 text-fazenda'
                  }`}>
                    {b.dia_semana.split('-')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Modalidade de Entrega */}
          <div className="space-y-1.5">
            <label className="text-xs font-black text-fazenda uppercase tracking-wider block">
              Como deseja receber?
            </label>
            <div className="flex items-center gap-2 bg-creme-100 p-1.5 rounded-2xl border border-amber-200/60">
              <button
                onClick={() => setModalidade('retirada')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                  modalidade === 'retirada'
                    ? 'bg-white text-fazenda-dark shadow-sm border border-amber-200'
                    : 'text-fazenda-light hover:text-fazenda-dark'
                }`}
              >
                <Store className="w-3.5 h-3.5 text-queijo" />
                <span>Retirar na Van</span>
                <span className="text-[9px] bg-pasto/10 text-pasto-dark px-1 rounded">Grátis</span>
              </button>

              <button
                onClick={() => setModalidade('delivery')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                  modalidade === 'delivery'
                    ? 'bg-white text-fazenda-dark shadow-sm border border-amber-200'
                    : 'text-fazenda-light hover:text-fazenda-dark'
                }`}
              >
                <Truck className="w-3.5 h-3.5 text-queijo" />
                <span>Delivery Local</span>
                <span className="text-[9px] bg-amber-200/50 text-fazenda-dark px-1 rounded">
                  +R$ {bairroSelecionado.taxa_delivery.toFixed(2)}
                </span>
              </button>
            </div>
          </div>

        </div>

        {/* Resumo do Local Escolhido */}
        <div className="pt-3 border-t border-fazenda/10 flex flex-wrap items-center justify-between text-xs text-fazenda gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-fazenda-dark">📍 Ponto da Unidade Móvel:</span>
            <span>{bairroSelecionado.ponto_referencia}</span>
          </div>
          <div className="flex items-center gap-1 text-pasto-dark font-bold">
            <Clock className="w-3.5 h-3.5" />
            <span>Horário: {bairroSelecionado.horario_inicio} às {bairroSelecionado.horario_fim}</span>
          </div>
        </div>
      </div>

      {/* FILTROS E BUSCA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Categorias */}
        <div className="flex flex-wrap items-center gap-2">
          {categorias.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoriaAtiva(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-black transition-all ${
                categoriaAtiva === cat
                  ? 'bg-queijo text-fazenda-dark shadow-sm'
                  : 'bg-white text-fazenda-dark hover:bg-amber-100/60 border border-amber-200/60'
              }`}
            >
              {cat === 'Todas' ? '🧀 Todos os Laticínios' : cat}
            </button>
          ))}
        </div>

        {/* Campo de Busca */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-fazenda-light" />
          <input
            type="text"
            placeholder="Buscar por queijo, manteiga ou doce..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-2xl border border-amber-200/80 bg-white focus:outline-none focus:ring-2 focus:ring-queijo text-fazenda-dark"
          />
        </div>
      </div>

      {/* GRID DE PRODUTOS */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {produtosFiltrados.map(prod => (
          <div
            key={prod.id}
            className="bg-white rounded-3xl border border-amber-200/70 p-5 shadow-sm hover:shadow-artesanal transition-all flex flex-col justify-between"
          >
            <div>
              {/* Box da Imagem / Emoji */}
              <div className="relative bg-gradient-to-b from-creme-100 to-amber-100/50 rounded-2xl h-44 flex items-center justify-center text-6xl border border-amber-200/40">
                <span className="transform hover:scale-110 transition-transform duration-300">
                  {prod.imagem}
                </span>

                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-white/90 backdrop-blur-sm rounded-md text-[10px] font-black text-fazenda uppercase tracking-wider border border-amber-200">
                  {prod.classe}
                </span>

                {prod.alerta_validade && (
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-amber-500 text-white rounded-md text-[9px] font-black uppercase flex items-center gap-1 shadow-sm">
                    <AlertTriangle className="w-2.5 h-2.5" /> Lote Fresco
                  </span>
                )}
              </div>

              {/* Informações */}
              <div className="mt-4 space-y-1.5">
                <h3 className="font-editorial text-lg font-bold text-fazenda-dark leading-snug">
                  {prod.nome}
                </h3>
                <p className="text-xs text-fazenda-light leading-relaxed line-clamp-2">
                  {prod.descricao}
                </p>

                {/* Harmonização */}
                {prod.harmonizacao && (
                  <div className="bg-creme-100 rounded-xl p-2 border border-amber-200/40 text-[10px] text-fazenda">
                    <span className="font-bold text-fazenda-dark">🍷 Harmoniza com:</span> {prod.harmonizacao}
                  </div>
                )}

                <div className="flex items-center justify-between text-[11px] text-fazenda-light pt-1">
                  <span>📦 {prod.peso_label}</span>
                  <span className="font-mono text-fazenda font-bold">Lote: {prod.lote}</span>
                </div>
              </div>
            </div>

            {/* Preço e Ação */}
            <div className="mt-5 pt-4 border-t border-fazenda/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-fazenda-light block">Preço unitário</span>
                <span className="font-editorial text-xl font-black text-fazenda-dark">
                  R$ {prod.preco_tabela.toFixed(2)}
                </span>
              </div>

              <button
                onClick={() => adicionarAoCarrinho(prod, 1)}
                className="px-4 py-2.5 bg-queijo hover:bg-queijo-dark text-fazenda-dark rounded-xl font-black text-xs shadow-sm flex items-center gap-1.5 transition-all active:scale-95"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Reservar</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {produtosFiltrados.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center border border-amber-200 max-w-md mx-auto">
          <span className="text-5xl block mb-3">🧀</span>
          <h4 className="font-editorial text-xl font-bold text-fazenda-dark">
            Nenhum laticínio encontrado
          </h4>
          <p className="text-xs text-fazenda-light mt-1">
            Tente buscar por outro termo ou selecione todas as categorias.
          </p>
        </div>
      )}

    </div>
  );
}
