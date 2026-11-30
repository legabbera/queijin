import React, { useState } from 'react';
import { useQueijin } from '../context/QueijinContext';
import { X, ShoppingBag, Trash2, Plus, Minus, MessageCircle, MapPin, Truck, Store, Gift, Sparkles, CheckCircle2 } from 'lucide-react';

export default function CartDrawer() {
  const {
    carrinhoAberto,
    setCarrinhoAberto,
    carrinho,
    removerDoCarrinho,
    atualizarQtdCarrinho,
    subtotal,
    taxaEntrega,
    descontoAniversario,
    totalGeral,
    totalItens,
    bairroSelecionado,
    bairros,
    setBairroId,
    modalidade,
    setModalidade,
    enderecoDelivery,
    setEnderecoDelivery,
    clienteAtual,
    fidelidadeConfig,
    finalizarPedidoWhatsApp,
    setAbaAtiva
  } = useQueijin();

  const [nomeCliente, setNomeCliente] = useState(clienteAtual.nome);
  const [whatsCliente, setWhatsCliente] = useState(clienteAtual.whatsapp);
  const [sucessoDisparo, setSucessoDisparo] = useState(false);

  if (!carrinhoAberto) return null;

  const handleCheckout = () => {
    finalizarPedidoWhatsApp({
      nome: nomeCliente,
      whatsapp: whatsCliente,
      endereco: enderecoDelivery
    });
    setSucessoDisparo(true);
    setTimeout(() => {
      setSucessoDisparo(false);
      setCarrinhoAberto(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={() => setCarrinhoAberto(false)}
        className="absolute inset-0 bg-fazenda-dark/60 backdrop-blur-sm transition-opacity animate-in fade-in"
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-creme-100 shadow-2xl flex flex-col border-l border-fazenda/10 animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="px-5 py-4 border-b border-fazenda/10 bg-creme-50 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-queijo/20 text-queijo-dark flex items-center justify-center font-bold">
                <ShoppingBag className="w-5 h-5 text-fazenda" />
              </div>
              <div>
                <h3 className="font-editorial text-lg font-bold text-fazenda-dark">
                  Reserva do Lote
                </h3>
                <p className="text-[11px] text-fazenda-light">
                  {totalItens} {totalItens === 1 ? 'item reservado' : 'itens reservados'} para entrega local
                </p>
              </div>
            </div>
            <button
              onClick={() => setCarrinhoAberto(false)}
              className="p-2 text-fazenda-light hover:text-fazenda-dark rounded-xl hover:bg-amber-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Conteúdo com Scroll */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">

            {/* Configuração do Bairro e Modalidade */}
            <div className="bg-white rounded-2xl p-4 border border-amber-200/60 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-fazenda uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-queijo" /> Parada do Bairro:
                </label>
                <select
                  value={bairroSelecionado.id}
                  onChange={(e) => setBairroId(e.target.value)}
                  className="bg-creme-100 text-xs font-bold text-fazenda-dark rounded-lg px-2.5 py-1.5 border border-amber-200 focus:outline-none focus:ring-2 focus:ring-queijo"
                >
                  {bairros.map(b => (
                    <option key={b.id} value={b.id}>
                      {b.bairro} ({b.dia_semana.split('-')[0]})
                    </option>
                  ))}
                </select>
              </div>

              {/* Seletor de Modalidade: Retirada vs Delivery */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setModalidade('retirada')}
                  className={`p-2.5 rounded-xl border text-left transition-all flex flex-col gap-1 ${
                    modalidade === 'retirada'
                      ? 'bg-amber-100/70 border-queijo text-fazenda-dark font-bold ring-1 ring-queijo'
                      : 'bg-creme-50 border-amber-200/50 text-fazenda-light hover:bg-creme-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <Store className="w-3.5 h-3.5 text-queijo" />
                    <span>Retirada no Ponto</span>
                  </div>
                  <span className="text-[10px] text-pasto font-black uppercase">Grátis</span>
                </button>

                <button
                  type="button"
                  onClick={() => setModalidade('delivery')}
                  className={`p-2.5 rounded-xl border text-left transition-all flex flex-col gap-1 ${
                    modalidade === 'delivery'
                      ? 'bg-amber-100/70 border-queijo text-fazenda-dark font-bold ring-1 ring-queijo'
                      : 'bg-creme-50 border-amber-200/50 text-fazenda-light hover:bg-creme-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <Truck className="w-3.5 h-3.5 text-queijo" />
                    <span>Delivery no Bairro</span>
                  </div>
                  <span className="text-[10px] text-fazenda-dark font-semibold">
                    +R$ {bairroSelecionado.taxa_delivery.toFixed(2)}
                  </span>
                </button>
              </div>

              {/* Informação do Local de Retirada ou Campo de Endereço */}
              {modalidade === 'retirada' ? (
                <div className="bg-amber-50/70 rounded-xl p-2.5 border border-amber-200/40 text-[11px] text-fazenda-dark">
                  <span className="font-bold text-fazenda">📍 Ponto da Unidade Móvel:</span> {bairroSelecionado.ponto_referencia} ({bairroSelecionado.horario_inicio} às {bairroSelecionado.horario_fim}).
                </div>
              ) : (
                <div className="space-y-1 pt-1">
                  <label className="text-[11px] font-semibold text-fazenda-dark">
                    Seu endereço completo ({bairroSelecionado.bairro}):
                  </label>
                  <input
                    type="text"
                    placeholder="Rua, número, apto e ponto de referência"
                    value={enderecoDelivery}
                    onChange={(e) => setEnderecoDelivery(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl border border-amber-200 bg-creme-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-queijo"
                  />
                </div>
              )}
            </div>

            {/* Lista de Itens do Carrinho */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-fazenda uppercase tracking-wider">
                Laticínios Selecionados ({totalItens}):
              </h4>

              {carrinho.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 text-center border border-dashed border-amber-300">
                  <span className="text-4xl block mb-2">🧀</span>
                  <p className="font-editorial text-base font-bold text-fazenda-dark mb-1">
                    Sua cesta está vazia!
                  </p>
                  <p className="text-xs text-fazenda-light mb-4">
                    Explore os queijos curados, manteigas e doces para reservar seu lote.
                  </p>
                  <button
                    onClick={() => {
                      setCarrinhoAberto(false);
                      setAbaAtiva('loja');
                    }}
                    className="px-4 py-2 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-bold text-xs rounded-xl shadow-sm"
                  >
                    Ver Cardápio
                  </button>
                </div>
              ) : (
                carrinho.map(item => (
                  <div 
                    key={item.produto.id}
                    className="bg-white rounded-2xl p-3 border border-amber-200/60 shadow-sm flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-creme-100 flex items-center justify-center text-2xl flex-shrink-0 border border-amber-200/40">
                        {item.produto.imagem}
                      </div>
                      <div className="min-w-0">
                        <h5 className="font-editorial text-xs sm:text-sm font-bold text-fazenda-dark truncate">
                          {item.produto.nome}
                        </h5>
                        <p className="text-[11px] text-fazenda-light">
                          {item.produto.peso_label} • <span className="font-bold text-fazenda-dark">R$ {item.produto.preco_tabela.toFixed(2)}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="flex items-center border border-amber-200 rounded-xl bg-creme-50 overflow-hidden">
                        <button
                          onClick={() => atualizarQtdCarrinho(item.produto.id, -1)}
                          className="px-2 py-1 text-fazenda hover:bg-amber-100 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-black text-fazenda-dark min-w-[20px] text-center">
                          {item.qtd}
                        </span>
                        <button
                          onClick={() => atualizarQtdCarrinho(item.produto.id, 1)}
                          className="px-2 py-1 text-fazenda hover:bg-amber-100 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removerDoCarrinho(item.produto.id)}
                        className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remover"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Benefício de Aniversariante se aplicável */}
            {clienteAtual.aniversariante_mes && (
              <div className="bg-gradient-to-r from-amber-500/10 via-amber-400/20 to-amber-500/10 rounded-2xl p-3 border border-amber-300 flex items-center gap-2.5">
                <Gift className="w-5 h-5 text-queijo flex-shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-fazenda-dark">
                    Mês de Aniversário Especial! 🎂
                  </p>
                  <p className="text-fazenda-light text-[11px]">
                    Desconto de {fidelidadeConfig.cupom_aniversario_porcentagem}% aplicado na sua reserva.
                  </p>
                </div>
              </div>
            )}

            {/* Identificação do Cliente */}
            <div className="bg-white rounded-2xl p-4 border border-amber-200/60 shadow-sm space-y-2.5">
              <label className="text-xs font-bold text-fazenda uppercase tracking-wider block">
                Seus Dados para o Comprovante:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Seu Nome"
                  value={nomeCliente}
                  onChange={(e) => setNomeCliente(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl border border-amber-200 bg-creme-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-queijo"
                />
                <input
                  type="text"
                  placeholder="Seu WhatsApp"
                  value={whatsCliente}
                  onChange={(e) => setWhatsCliente(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl border border-amber-200 bg-creme-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-queijo"
                />
              </div>
            </div>

          </div>

          {/* Rodapé com Totais e Botão de WhatsApp */}
          {carrinho.length > 0 && (
            <div className="p-5 border-t border-fazenda/10 bg-creme-50 space-y-3 shadow-lg">
              <div className="space-y-1.5 text-xs text-fazenda-dark">
                <div className="flex justify-between">
                  <span className="text-fazenda-light">Subtotal dos produtos:</span>
                  <span className="font-semibold">R$ {subtotal.toFixed(2)}</span>
                </div>
                
                {modalidade === 'delivery' && (
                  <div className="flex justify-between">
                    <span className="text-fazenda-light">Taxa de Entrega ({bairroSelecionado.bairro}):</span>
                    <span className="font-semibold">+R$ {taxaEntrega.toFixed(2)}</span>
                  </div>
                )}

                {descontoAniversario > 0 && (
                  <div className="flex justify-between text-pasto-dark font-semibold">
                    <span>Desconto Aniversariante ({fidelidadeConfig.cupom_aniversario_porcentagem}%):</span>
                    <span>-R$ {descontoAniversario.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-base font-extrabold text-fazenda-dark pt-2 border-t border-fazenda/10">
                  <span className="font-editorial text-lg">Total da Reserva:</span>
                  <span className="text-xl text-fazenda-dark">R$ {totalGeral.toFixed(2)}</span>
                </div>
              </div>

              {sucessoDisparo ? (
                <div className="w-full py-3.5 bg-pasto text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-md animate-in zoom-in-95">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Reserva Aberta no WhatsApp!</span>
                </div>
              ) : (
                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-gradient-to-r from-pasto to-pasto-dark hover:from-pasto-light hover:to-pasto text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-pasto/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                  <MessageCircle className="w-5 h-5 text-white fill-white" />
                  <span>Confirmar Reserva no WhatsApp</span>
                </button>
              )}

              <p className="text-[10px] text-center text-fazenda-light">
                🔒 Pagamento realizado apenas no momento da retirada ou entrega.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
