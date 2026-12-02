import React, { useState } from 'react';
import { useQueijin } from '../context/QueijinContext';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  MapPin,
  Truck,
  Store,
  Gift,
  CheckCircle2,
  Users,
  ExternalLink,
  Bell,
  CreditCard,
  Zap,
  Banknote,
  Copy,
  Check
} from 'lucide-react';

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
    formaPagamento,
    setFormaPagamento,
    trocoPara,
    setTrocoPara,
    pagamentosConfig,
    clienteAtual,
    fidelidadeConfig,
    finalizarPedidoWhatsApp,
    registrarEntradaGrupoClienteAtual,
    setAbaAtiva
  } = useQueijin();

  const [nomeCliente, setNomeCliente] = useState(clienteAtual.nome);
  const [whatsCliente, setWhatsCliente] = useState(clienteAtual.whatsapp);
  const [sucessoDisparo, setSucessoDisparo] = useState(false);
  const [clicouGrupo, setClicouGrupo] = useState(false);
  const [copiouChavePix, setCopiouChavePix] = useState(false);

  if (!carrinhoAberto) return null;

  const maquininhaAtiva = pagamentosConfig?.maquininhas?.find(m => m.ativa);

  const copiarChavePix = () => {
    if (!pagamentosConfig?.pix?.chave) return;
    navigator.clipboard?.writeText(pagamentosConfig.pix.chave);
    setCopiouChavePix(true);
    setTimeout(() => setCopiouChavePix(false), 2000);
  };

  const fecharDrawer = () => {
    setSucessoDisparo(false);
    setClicouGrupo(false);
    setCarrinhoAberto(false);
  };

  const handleCheckout = () => {
    finalizarPedidoWhatsApp({
      nome: nomeCliente,
      whatsapp: whatsCliente,
      endereco: enderecoDelivery,
      formaPagamento,
      trocoPara
    });
    setSucessoDisparo(true);
  };

  const handleEntrarGrupoBairro = () => {
    registrarEntradaGrupoClienteAtual(bairroSelecionado.grupo_codigo);
    setClicouGrupo(true);
    if (bairroSelecionado.grupo_whatsapp_link) {
      window.open(bairroSelecionado.grupo_whatsapp_link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={fecharDrawer}
        className="absolute inset-0 bg-fazenda-dark/60 backdrop-blur-sm transition-opacity animate-in fade-in"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full sm:max-w-md flex justify-end">
        <div className="w-full h-[100dvh] bg-creme-100 shadow-2xl flex flex-col border-l border-fazenda/10 animate-in slide-in-from-right duration-300 overflow-hidden">
          
          {/* Header */}
          <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-fazenda/10 bg-creme-50 flex items-center justify-between gap-2 flex-shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-queijo/20 text-queijo-dark flex items-center justify-center font-bold flex-shrink-0">
                <ShoppingBag className="w-5 h-5 text-fazenda" />
              </div>
              <div className="min-w-0">
                <h3 className="font-editorial text-base sm:text-lg font-bold text-fazenda-dark truncate">
                  {sucessoDisparo ? 'Reserva Enviada!' : 'Reserva do Lote'}
                </h3>
                <p className="text-[11px] text-fazenda-light truncate">
                  {sucessoDisparo
                    ? `${bairroSelecionado.bairro} (${bairroSelecionado.grupo_codigo || '#VIP'}) • ${bairroSelecionado.dia_semana}`
                    : `${totalItens} ${totalItens === 1 ? 'item reservado' : 'itens reservados'} para entrega local`}
                </p>
              </div>
            </div>
            <button
              onClick={fecharDrawer}
              aria-label="Fechar carrinho"
              className="p-2 text-fazenda-light hover:text-fazenda-dark rounded-xl hover:bg-amber-100 transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* TELA PÓS-RESERVA: CONVITE AUTOMÁTICO PARA O GRUPO VIP DO BAIRRO (#bairro001) */}
          {sucessoDisparo ? (
            <div className="flex-1 overflow-y-auto p-5 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                {/* Confirmação */}
                <div className="bg-white rounded-3xl p-5 border border-pasto/30 shadow-sm text-center space-y-2.5">
                  <div className="w-14 h-14 rounded-2xl bg-pasto/15 text-pasto-dark flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-editorial text-xl font-black text-fazenda-dark">
                    Reserva Aberta no WhatsApp!
                  </h4>
                  <p className="text-xs text-fazenda-light leading-relaxed">
                    Seu pedido para <strong className="text-fazenda-dark">{bairroSelecionado.bairro}</strong> ({bairroSelecionado.dia_semana}) foi montado no WhatsApp. Basta enviar a mensagem lá para confirmar seu lote!
                  </p>
                </div>

                {/* Convite Automático Direcionado para o Grupo do Bairro (#bairro001) */}
                {bairroSelecionado.grupo_whatsapp_link && (
                  <div className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-br from-[#FEF3C7] via-amber-100 to-green-100 border-2 border-pasto/50 shadow-artesanal space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-pasto text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                        <Users className="w-3.5 h-3.5" />
                        Grupo VIP do Bairro
                      </span>
                      {bairroSelecionado.grupo_codigo && (
                        <span className="px-2.5 py-1 rounded-lg bg-fazenda-dark text-queijo font-mono text-[11px] font-black">
                          {bairroSelecionado.grupo_codigo}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5 text-left">
                      <h5 className="font-editorial text-lg font-black text-fazenda-dark leading-tight">
                        Entre no Grupo de {bairroSelecionado.bairro} e não perca nenhuma parada!
                      </h5>
                      <p className="text-xs text-fazenda leading-relaxed">
                        Receba o <strong>horário exato da van</strong>, abertura de lotes frescos e <strong>ofertas relâmpago exclusivas</strong> do seu bairro.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] font-bold text-pasto-dark bg-white/80 rounded-xl px-3 py-2 border border-pasto/20">
                      <Bell className="w-4 h-4 flex-shrink-0 text-pasto" />
                      <span>Grupo silencioso (só avisos da van • zero spam)</span>
                    </div>

                    <button
                      type="button"
                      onClick={handleEntrarGrupoBairro}
                      className="w-full py-3.5 px-4 bg-gradient-to-r from-pasto to-pasto-dark hover:from-pasto-light hover:to-pasto text-white font-black text-xs sm:text-sm rounded-2xl shadow-lg shadow-pasto/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                    >
                      <MessageCircle className="w-5 h-5 fill-white" />
                      <span>
                        {clicouGrupo
                          ? `Convite Aberto (${bairroSelecionado.grupo_codigo || bairroSelecionado.bairro}) ✓`
                          : `Entrar no Grupo ${bairroSelecionado.bairro} ${bairroSelecionado.grupo_codigo ? `(${bairroSelecionado.grupo_codigo})` : ''}`}
                      </span>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-3 border-t border-fazenda/10">
                <button
                  type="button"
                  onClick={fecharDrawer}
                  className="w-full py-3 bg-white hover:bg-creme-200 text-fazenda-dark font-bold text-xs rounded-2xl border border-amber-200 transition-colors"
                >
                  Fechar e Continuar Navegando
                </button>
              </div>
            </div>
          ) : (
          <>
          {/* Conteúdo com Scroll */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-5 space-y-4 sm:space-y-5">

            {/* Configuração do Bairro e Modalidade */}
            <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-amber-200/60 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold text-fazenda uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-queijo flex-shrink-0" /> Parada do Bairro:
                </label>
                <select
                  value={bairroSelecionado.id}
                  onChange={(e) => setBairroId(e.target.value)}
                  className="bg-creme-100 text-xs font-bold text-fazenda-dark rounded-lg px-2.5 py-1.5 border border-amber-200 focus:outline-none focus:ring-2 focus:ring-queijo max-w-full"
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

            {/* Forma de Pagamento: Pix, Crédito, Débito ou Dinheiro (Cash) */}
            <div className="bg-white rounded-2xl p-4 border border-amber-200/60 shadow-sm space-y-3">
              <label className="text-xs font-bold text-fazenda uppercase tracking-wider flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-queijo" /> Como prefere pagar?
              </label>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormaPagamento('pix')}
                  className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 ${
                    formaPagamento === 'pix'
                      ? 'bg-green-50 border-pasto text-pasto-dark font-extrabold ring-1 ring-pasto'
                      : 'bg-creme-50 border-amber-200/60 text-fazenda-dark hover:bg-creme-100'
                  }`}
                >
                  <Zap className="w-4 h-4 text-pasto flex-shrink-0" />
                  <div>
                    <span className="text-xs block leading-tight">Pix</span>
                    <span className="text-[10px] text-pasto-dark font-semibold">Instantâneo</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormaPagamento('credito')}
                  className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 ${
                    formaPagamento === 'credito'
                      ? 'bg-amber-100/80 border-queijo text-fazenda-dark font-extrabold ring-1 ring-queijo'
                      : 'bg-creme-50 border-amber-200/60 text-fazenda-dark hover:bg-creme-100'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-queijo-dark flex-shrink-0" />
                  <div>
                    <span className="text-xs block leading-tight">Crédito</span>
                    <span className="text-[10px] text-fazenda-light font-semibold">Maquininha</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormaPagamento('debito')}
                  className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 ${
                    formaPagamento === 'debito'
                      ? 'bg-amber-100/80 border-queijo text-fazenda-dark font-extrabold ring-1 ring-queijo'
                      : 'bg-creme-50 border-amber-200/60 text-fazenda-dark hover:bg-creme-100'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-fazenda flex-shrink-0" />
                  <div>
                    <span className="text-xs block leading-tight">Débito</span>
                    <span className="text-[10px] text-fazenda-light font-semibold">Maquininha</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormaPagamento('dinheiro')}
                  className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 ${
                    formaPagamento === 'dinheiro'
                      ? 'bg-amber-100/80 border-queijo text-fazenda-dark font-extrabold ring-1 ring-queijo'
                      : 'bg-creme-50 border-amber-200/60 text-fazenda-dark hover:bg-creme-100'
                  }`}
                >
                  <Banknote className="w-4 h-4 text-pasto-dark flex-shrink-0" />
                  <div>
                    <span className="text-xs block leading-tight">Dinheiro</span>
                    <span className="text-[10px] text-fazenda-light font-semibold">Cash na hora</span>
                  </div>
                </button>
              </div>

              {formaPagamento === 'pix' && pagamentosConfig?.pix?.chave && (
                <div className="bg-green-50/90 rounded-xl p-2.5 border border-pasto/25 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase text-pasto-dark block">
                      Chave Pix ({pagamentosConfig.pix.tipo_chave}) — pague na hora ou adiantado:
                    </span>
                    <span className="text-xs font-mono font-black text-fazenda-dark truncate block">
                      {pagamentosConfig.pix.chave}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={copiarChavePix}
                    className="px-2.5 py-1.5 bg-white hover:bg-green-100 text-pasto-dark font-extrabold text-[11px] rounded-lg border border-pasto/30 flex items-center gap-1 flex-shrink-0"
                  >
                    {copiouChavePix ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiouChavePix ? 'Copiada!' : 'Copiar'}</span>
                  </button>
                </div>
              )}

              {(formaPagamento === 'credito' || formaPagamento === 'debito') && (
                <div className="bg-amber-50/80 rounded-xl p-2.5 border border-amber-200/60 text-[11px] text-fazenda-dark">
                  💳 Levamos a maquininha <strong>{maquininhaAtiva ? maquininhaAtiva.provedor : 'da van'}</strong> (crédito, débito e aproximação) na parada e no delivery local.
                </div>
              )}

              {formaPagamento === 'dinheiro' && (
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-fazenda-dark block">
                    Precisa de troco para quanto? (opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: 100,00 ou 200,00 (deixe em branco se não precisar)"
                    value={trocoPara}
                    onChange={(e) => setTrocoPara(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl border border-amber-200 bg-creme-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-queijo"
                  />
                </div>
              )}
            </div>

            {/* Identificação do Cliente */}
            <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-amber-200/60 shadow-sm space-y-2.5">
              <label className="text-xs font-bold text-fazenda uppercase tracking-wider block">
                Seus Dados para o Comprovante:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  placeholder="Seu Nome"
                  value={nomeCliente}
                  onChange={(e) => setNomeCliente(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-amber-200 bg-creme-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-queijo"
                />
                <input
                  type="text"
                  placeholder="Seu WhatsApp"
                  value={whatsCliente}
                  onChange={(e) => setWhatsCliente(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-amber-200 bg-creme-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-queijo"
                />
              </div>
            </div>

          </div>

          {/* Rodapé com Totais e Botão de WhatsApp */}
          {carrinho.length > 0 && (
            <div className="p-4 sm:p-5 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-fazenda/10 bg-creme-50 space-y-3 shadow-lg flex-shrink-0">
              <div className="space-y-1.5 text-xs text-fazenda-dark">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-fazenda-light truncate">Subtotal dos produtos:</span>
                  <span className="font-semibold whitespace-nowrap">R$ {subtotal.toFixed(2)}</span>
                </div>
                
                {modalidade === 'delivery' && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-fazenda-light truncate">Taxa de Entrega ({bairroSelecionado.bairro}):</span>
                    <span className="font-semibold whitespace-nowrap">+R$ {taxaEntrega.toFixed(2)}</span>
                  </div>
                )}

                {descontoAniversario > 0 && (
                  <div className="flex items-center justify-between gap-2 text-pasto-dark font-semibold">
                    <span className="truncate">Desconto Aniversariante ({fidelidadeConfig.cupom_aniversario_porcentagem}%):</span>
                    <span className="whitespace-nowrap">-R$ {descontoAniversario.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 text-base font-extrabold text-fazenda-dark pt-2 border-t border-fazenda/10">
                  <span className="font-editorial text-base sm:text-lg">Total da Reserva:</span>
                  <span className="text-lg sm:text-xl text-fazenda-dark whitespace-nowrap">R$ {totalGeral.toFixed(2)}</span>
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
          </>
          )}

        </div>
      </div>
    </div>
  );
}
