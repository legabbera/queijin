import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { useQueijin } from '../../context/QueijinContext';
import {
  CreditCard,
  Zap,
  Banknote,
  Plus,
  QrCode,
  Edit2,
  Trash2,
  X,
  Check,
  Copy,
  Printer,
  Settings,
  Power,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

// Gerador de payload BR Code Pix (Padrão EMVCo Banco Central) com CRC16-CCITT
function gerarPayloadPix({ chave, recebedor, cidade }) {
  const limparTexto = (str, max) =>
    (str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9 ]/g, '')
      .toUpperCase()
      .slice(0, max) || 'QUEIJIN';

  const campo = (id, valor) => `${id}${String(valor.length).padStart(2, '0')}${valor}`;

  const chaveLimpa = (chave || '').trim();
  const merchantAccount = campo('00', 'br.gov.bcb.pix') + campo('01', chaveLimpa);
  const nome = limparTexto(recebedor, 25);
  const cid = limparTexto(cidade, 15);

  const payloadSemCRC =
    campo('00', '01') +
    campo('26', merchantAccount) +
    campo('52', '0000') +
    campo('53', '986') +
    campo('58', 'BR') +
    campo('59', nome) +
    campo('60', cid) +
    campo('62', campo('05', 'QUEIJIN')) +
    '6304';

  let crc = 0xffff;
  for (let i = 0; i < payloadSemCRC.length; i++) {
    crc ^= payloadSemCRC.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) !== 0 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }

  return payloadSemCRC + crc.toString(16).toUpperCase().padStart(4, '0');
}

const PROVEDORES_MAQUININHA = [
  'Stone',
  'Mercado Pago',
  'PagBank',
  'Cielo',
  'Ton',
  'SumUp',
  'InfinitePay',
  'Rede',
  'Getnet'
];

export default function PagamentosTab() {
  const {
    reservas,
    bairros,
    pagamentosConfig,
    atualizarPixConfig,
    atualizarTaxasPagamento,
    salvarMaquininha,
    excluirMaquininha,
    alternarMaquininhaAtiva,
    adicionarEntradaCash,
    excluirEntradaCash,
    calcularTaxaPagamento
  } = useQueijin();

  // Estados dos formulários de configuração
  const [pixForm, setPixForm] = useState(pagamentosConfig.pix);
  const [taxasForm, setTaxasForm] = useState(pagamentosConfig.taxas);
  const [salvouConfig, setSalvouConfig] = useState(false);

  // Modais
  const [modalMaqAberto, setModalMaqAberto] = useState(false);
  const [maqEditando, setMaqEditando] = useState(null);
  const [maqForm, setMaqForm] = useState({
    apelido: '',
    provedor: 'Stone',
    modelo: 'Smart POS 4G',
    serial: '',
    unidade: 'Unidade Móvel Principal',
    taxa_debito: 1.49,
    taxa_credito: 3.19,
    aceita_pix_tela: true
  });

  const [modalCashAberto, setModalCashAberto] = useState(false);
  const [cashForm, setCashForm] = useState({ descricao: '', valor: '' });

  const [modalPlacaPixAberto, setModalPlacaPixAberto] = useState(false);
  const [qrPixUrl, setQrPixUrl] = useState('');
  const [payloadPixAtual, setPayloadPixAtual] = useState('');
  const [copiouPix, setCopiouPix] = useState(false);

  useEffect(() => {
    setPixForm(pagamentosConfig.pix);
    setTaxasForm(pagamentosConfig.taxas);
  }, [pagamentosConfig.pix, pagamentosConfig.taxas]);

  // Gerar QR Code real quando abrir a Placa Pix
  useEffect(() => {
    if (!modalPlacaPixAberto) return;
    const payload = gerarPayloadPix(pagamentosConfig.pix);
    setPayloadPixAtual(payload);
    QRCode.toDataURL(payload, {
      width: 320,
      margin: 2,
      color: { dark: '#451A03', light: '#FFFFFF' }
    })
      .then(setQrPixUrl)
      .catch(() => setQrPixUrl(''));
  }, [modalPlacaPixAberto, pagamentosConfig.pix]);

  // Conciliação Real por Meio de Pagamento
  let brutoTotal = 0;
  let taxasTotais = 0;
  let totalPix = 0;
  let totalDebito = 0;
  let totalCredito = 0;
  let totalDinheiroVendas = 0;

  reservas.forEach(r => {
    const val = Number(r.valor_total) || 0;
    const metodo = (r.forma_pagamento || 'pix').toLowerCase();
    brutoTotal += val;
    const calc = calcularTaxaPagamento(val, metodo);
    taxasTotais += calc.valorTaxa;

    if (metodo === 'pix') totalPix += val;
    else if (metodo === 'debito') totalDebito += val;
    else if (metodo === 'credito') totalCredito += val;
    else totalDinheiroVendas += val;
  });

  const entradasCash = pagamentosConfig.entradas_cash || [];
  const totalAportesCash = entradasCash.reduce((acc, c) => acc + (Number(c.valor) || 0), 0);
  const totalCashCaixa = totalDinheiroVendas + totalAportesCash;
  const liquidoReal = brutoTotal - taxasTotais;

  const fmt = (v) =>
    Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const handleSalvarConfig = (e) => {
    e.preventDefault();
    atualizarPixConfig(pixForm);
    atualizarTaxasPagamento(taxasForm);
    setSalvouConfig(true);
    setTimeout(() => setSalvouConfig(false), 2200);
  };

  const abrirModalNovaMaq = () => {
    setMaqEditando(null);
    setMaqForm({
      apelido: '',
      provedor: 'Stone',
      modelo: 'Smart POS 4G',
      serial: '',
      unidade: 'Unidade Móvel Principal',
      taxa_debito: pagamentosConfig.taxas.debito,
      taxa_credito: pagamentosConfig.taxas.credito,
      aceita_pix_tela: true
    });
    setModalMaqAberto(true);
  };

  const abrirModalEditarMaq = (maq) => {
    setMaqEditando(maq);
    setMaqForm({ ...maq });
    setModalMaqAberto(true);
  };

  const handleSalvarMaq = (e) => {
    e.preventDefault();
    salvarMaquininha(maqEditando ? { ...maqForm, id: maqEditando.id } : maqForm);
    setModalMaqAberto(false);
  };

  const handleSalvarCash = (e) => {
    e.preventDefault();
    const val = parseFloat(String(cashForm.valor).replace(',', '.'));
    if (!val || val <= 0) return;
    adicionarEntradaCash({
      descricao: cashForm.descricao || 'Reforço de troco / dinheiro em caixa',
      valor: val
    });
    setCashForm({ descricao: '', valor: '' });
    setModalCashAberto(false);
  };

  const copiarCodigoPix = (texto) => {
    navigator.clipboard?.writeText(texto);
    setCopiouPix(true);
    setTimeout(() => setCopiouPix(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* TOPO DA ABA */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl font-extrabold text-fazenda-dark flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-queijo" />
            Pagamentos, Maquininhas &amp; Pix ⚡
          </h2>
          <p className="text-xs text-fazenda-light mt-0.5">
            Controle de entradas em Cash, Cartão Crédito/Débito, Pix oficial, taxas das maquininhas e Placa Pix da van
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setModalCashAberto(true)}
            className="px-4 py-2.5 bg-pasto hover:bg-pasto-dark text-white font-black text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Adicionar Cash</span>
          </button>

          <button
            type="button"
            onClick={() => setModalPlacaPixAberto(true)}
            className="px-4 py-2.5 bg-white hover:bg-amber-50 text-fazenda-dark font-extrabold text-xs rounded-xl border border-amber-300 shadow-sm flex items-center gap-1.5 transition-all"
          >
            <QrCode className="w-4 h-4 text-pasto-dark" />
            <span>Placa Pix (QR)</span>
          </button>

          <button
            type="button"
            onClick={abrirModalNovaMaq}
            className="px-4 py-2.5 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-black text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Conectar Maquininha</span>
          </button>
        </div>
      </div>

      {/* BLOCO 1: ENTRADAS POR CANAL + CONCILIAÇÃO BRUTO x TAXAS x LÍQUIDO */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-amber-200/80 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-editorial text-lg font-extrabold text-fazenda-dark">
              Entradas de Recursos &amp; Meios de Pagamento
            </h3>
            <p className="text-xs text-fazenda-light">
              Acompanhe automaticamente o volume em cada canal de recebimento da unidade móvel e delivery
            </p>
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-creme-100 text-fazenda border border-amber-200 self-start">
            {reservas.length} pedidos conciliados
          </span>
        </div>

        {/* 4 Cards de Canais */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Cartão Débito */}
          <div className="bg-creme-50 rounded-2xl p-4 border border-amber-200/80">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-black uppercase tracking-wider text-fazenda-light">
                Cartão Débito
              </span>
              <span className="text-lg">💳</span>
            </div>
            <strong className="font-editorial text-2xl font-black text-fazenda-dark block">
              {fmt(totalDebito)}
            </strong>
            <p className="text-[11px] text-fazenda-light mt-1">
              Taxa configurada: <strong className="text-fazenda">{pagamentosConfig.taxas.debito}%</strong>
            </p>
          </div>

          {/* Cartão Crédito */}
          <div className="bg-creme-50 rounded-2xl p-4 border border-amber-200/80">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-black uppercase tracking-wider text-fazenda-light">
                Cartão Crédito
              </span>
              <span className="text-lg">💳</span>
            </div>
            <strong className="font-editorial text-2xl font-black text-fazenda-dark block">
              {fmt(totalCredito)}
            </strong>
            <p className="text-[11px] text-fazenda-light mt-1">
              Taxa configurada: <strong className="text-fazenda">{pagamentosConfig.taxas.credito}%</strong>
            </p>
          </div>

          {/* Pix Instantâneo */}
          <div className="bg-green-50/80 rounded-2xl p-4 border border-pasto/30">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-black uppercase tracking-wider text-pasto-dark">
                Pix Instantâneo
              </span>
              <Zap className="w-5 h-5 text-pasto" />
            </div>
            <strong className="font-editorial text-2xl font-black text-pasto-dark block">
              {fmt(totalPix)}
            </strong>
            <p className="text-[11px] text-pasto-dark/80 mt-1">
              Chave oficial ativa • <strong>Taxa {pagamentosConfig.taxas.pix}%</strong>
            </p>
          </div>

          {/* Dinheiro / Cash */}
          <div className="bg-amber-50/90 rounded-2xl p-4 border border-amber-300">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-900">
                Cash / Dinheiro
              </span>
              <Banknote className="w-5 h-5 text-amber-700" />
            </div>
            <strong className="font-editorial text-2xl font-black text-fazenda-dark block">
              {fmt(totalCashCaixa)}
            </strong>
            <p className="text-[11px] text-fazenda mt-1">
              Vendas: {fmt(totalDinheiroVendas)} + Troco/Cash: {fmt(totalAportesCash)}
            </p>
          </div>
        </div>

        {/* Barra de Conciliação Bruto - Taxas = Líquido */}
        <div className="grid sm:grid-cols-3 gap-3 pt-4 border-t border-fazenda/10">
          <div className="p-3.5 rounded-2xl bg-creme-50 border border-amber-200/60 flex items-center justify-between">
            <span className="text-xs font-bold text-fazenda-light">Faturamento Bruto (Vendas)</span>
            <strong className="font-editorial text-base font-black text-fazenda-dark">{fmt(brutoTotal)}</strong>
          </div>
          <div className="p-3.5 rounded-2xl bg-red-50/70 border border-red-200/70 flex items-center justify-between">
            <span className="text-xs font-bold text-red-700">Taxas Maquininhas</span>
            <strong className="font-editorial text-base font-black text-red-600">- {fmt(taxasTotais)}</strong>
          </div>
          <div className="p-3.5 rounded-2xl bg-green-100/70 border border-pasto/30 flex items-center justify-between">
            <span className="text-xs font-extrabold text-pasto-dark flex items-center gap-1">
              <TrendingUp className="w-4 h-4" /> Líquido Real
            </span>
            <strong className="font-editorial text-lg font-black text-pasto-dark">{fmt(liquidoReal)}</strong>
          </div>
        </div>
      </div>

      {/* BLOCO 2: MAQUININHAS CONECTADAS (VAN & DELIVERY) */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-amber-200/80 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-editorial text-lg font-extrabold text-fazenda-dark flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-queijo" />
              Maquininhas Conectadas ({pagamentosConfig.maquininhas.length})
            </h3>
            <p className="text-xs text-fazenda-light">
              Gerencie os terminais usados na unidade móvel e nos motoboys de delivery local
            </p>
          </div>
          <button
            type="button"
            onClick={abrirModalNovaMaq}
            className="px-3.5 py-2 bg-creme-100 hover:bg-amber-100 text-fazenda-dark font-bold text-xs rounded-xl border border-amber-200 flex items-center gap-1.5 self-start"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nova Maquininha</span>
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {pagamentosConfig.maquininhas.map(maq => (
            <div
              key={maq.id}
              className={`rounded-2xl p-4 border-2 transition-all flex flex-col justify-between gap-3 ${
                maq.ativa
                  ? 'bg-creme-50/70 border-amber-300'
                  : 'bg-gray-50 border-gray-200 opacity-75'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-fazenda-dark text-queijo text-[10px] font-black uppercase">
                      {maq.provedor}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                      maq.ativa ? 'bg-green-100 text-pasto-dark' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {maq.ativa ? '● Ativa' : 'Pausada'}
                    </span>
                    {maq.aceita_pix_tela && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-fazenda-dark text-[10px] font-bold">
                        ⚡ Pix na tela
                      </span>
                    )}
                  </div>
                  <h4 className="font-editorial text-base font-extrabold text-fazenda-dark mt-2">
                    {maq.apelido}
                  </h4>
                  <p className="text-[11px] text-fazenda-light">
                    {maq.modelo} {maq.serial ? `• Serial: ${maq.serial}` : ''}
                  </p>
                  <p className="text-[11px] font-semibold text-fazenda mt-1">
                    🚐 Unidade: {maq.unidade}
                  </p>
                </div>

                <div className="text-right text-[11px] bg-white px-3 py-2 rounded-xl border border-amber-200/70 flex-shrink-0">
                  <div className="text-fazenda-light">Débito: <strong className="text-fazenda-dark">{maq.taxa_debito}%</strong></div>
                  <div className="text-fazenda-light">Crédito: <strong className="text-fazenda-dark">{maq.taxa_credito}%</strong></div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2.5 border-t border-fazenda/10">
                <button
                  type="button"
                  onClick={() => alternarMaquininhaAtiva(maq.id)}
                  className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-amber-100 text-fazenda-dark border border-amber-200 text-[11px] font-bold flex items-center gap-1"
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{maq.ativa ? 'Pausar' : 'Ativar'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => abrirModalEditarMaq(maq)}
                  className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-amber-100 text-fazenda border border-amber-200 text-[11px] font-bold flex items-center gap-1"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Editar</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm(`Remover a maquininha "${maq.apelido}"?`)) excluirMaquininha(maq.id);
                  }}
                  className="p-1.5 rounded-xl text-red-500 hover:bg-red-50"
                  title="Excluir maquininha"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BLOCO 3: CONFIGURAÇÃO CHAVE PIX + TAXAS E HISTÓRICO DE CASH */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Configuração Pix & Taxas */}
        <form
          onSubmit={handleSalvarConfig}
          className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-amber-200/80 shadow-sm space-y-4 text-xs"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-editorial text-lg font-extrabold text-fazenda-dark flex items-center gap-2">
              <Settings className="w-5 h-5 text-queijo" />
              Chave Pix Oficial &amp; Taxas
            </h3>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-pasto-dark bg-green-100 px-2.5 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" /> Integrado ao Carrinho
            </span>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="font-bold text-fazenda-dark block mb-1">Tipo da Chave</label>
              <select
                value={pixForm.tipo_chave}
                onChange={e => setPixForm({ ...pixForm, tipo_chave: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50"
              >
                <option value="telefone">Telefone</option>
                <option value="cnpj">CNPJ</option>
                <option value="cpf">CPF</option>
                <option value="email">E-mail</option>
                <option value="aleatoria">Chave Aleatória</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="font-bold text-fazenda-dark block mb-1">Chave Pix Oficial</label>
              <input
                type="text"
                required
                value={pixForm.chave}
                onChange={e => setPixForm({ ...pixForm, chave: e.target.value })}
                placeholder="Ex: +5521974436415 ou CNPJ"
                className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 font-mono font-bold"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-fazenda-dark block mb-1">Nome do Recebedor (Placa Pix)</label>
              <input
                type="text"
                value={pixForm.recebedor}
                onChange={e => setPixForm({ ...pixForm, recebedor: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50"
              />
            </div>
            <div>
              <label className="font-bold text-fazenda-dark block mb-1">Cidade / Banco</label>
              <input
                type="text"
                value={pixForm.cidade}
                onChange={e => setPixForm({ ...pixForm, cidade: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-fazenda/10">
            <label className="font-extrabold text-fazenda block mb-2 uppercase text-[11px]">
              Taxas Médias para Conciliação Líquida (%)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div>
                <label className="text-[11px] font-bold text-fazenda-light block mb-1">Pix (%)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={taxasForm.pix}
                  onChange={e => setTaxasForm({ ...taxasForm, pix: e.target.value })}
                  className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50 font-mono font-bold text-center"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-fazenda-light block mb-1">Débito (%)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={taxasForm.debito}
                  onChange={e => setTaxasForm({ ...taxasForm, debito: e.target.value })}
                  className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50 font-mono font-bold text-center"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-fazenda-light block mb-1">Crédito (%)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={taxasForm.credito}
                  onChange={e => setTaxasForm({ ...taxasForm, credito: e.target.value })}
                  className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50 font-mono font-bold text-center"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-fazenda-light block mb-1">Cash (%)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={taxasForm.dinheiro}
                  onChange={e => setTaxasForm({ ...taxasForm, dinheiro: e.target.value })}
                  className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50 font-mono font-bold text-center"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-black text-xs rounded-xl shadow-sm transition-all"
            >
              {salvouConfig ? '✓ Configurações Salvas!' : 'Salvar Pix & Taxas'}
            </button>
          </div>
        </form>

        {/* Histórico de Cash / Fundo de Troco */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-amber-200/80 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg font-extrabold text-fazenda-dark flex items-center gap-2">
                <Banknote className="w-5 h-5 text-pasto" />
                Reforços em Cash (Troco)
              </h3>
              <button
                type="button"
                onClick={() => setModalCashAberto(true)}
                className="text-xs font-extrabold text-pasto-dark hover:underline"
              >
                + Lançar
              </button>
            </div>

            {entradasCash.length === 0 ? (
              <p className="text-xs text-fazenda-light py-6 text-center bg-creme-50 rounded-2xl border border-dashed border-amber-200">
                Nenhum reforço em dinheiro registrado hoje.
              </p>
            ) : (
              <div className="space-y-2.5">
                {entradasCash.map(c => (
                  <div
                    key={c.id}
                    className="p-3 rounded-2xl bg-creme-50 border border-amber-200/60 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-fazenda-dark truncate">{c.descricao}</p>
                      <p className="text-[10px] text-fazenda-light">{c.data} às {c.hora}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="font-editorial font-black text-sm text-pasto-dark">
                        + {fmt(c.valor)}
                      </span>
                      <button
                        type="button"
                        onClick={() => excluirEntradaCash(c.id)}
                        className="p-1 text-red-400 hover:text-red-600 rounded-lg"
                        title="Remover lançamento"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-fazenda/10 flex items-center justify-between text-xs">
            <span className="font-bold text-fazenda-light">Total em Dinheiro (Vendas + Troco):</span>
            <strong className="font-editorial text-base font-black text-fazenda-dark">{fmt(totalCashCaixa)}</strong>
          </div>
        </div>
      </div>

      {/* MODAL: CONECTAR / EDITAR MAQUININHA */}
      {modalMaqAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setModalMaqAberto(false)} className="absolute inset-0 bg-fazenda-dark/60 backdrop-blur-sm" />
          <div className="relative bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-amber-200 space-y-4">
            <div className="flex items-center justify-between border-b border-fazenda/10 pb-3">
              <h3 className="font-editorial text-lg font-extrabold text-fazenda-dark">
                {maqEditando ? 'Editar Maquininha' : 'Conectar Nova Maquininha'}
              </h3>
              <button onClick={() => setModalMaqAberto(false)} className="p-1 rounded-lg text-fazenda-light hover:bg-amber-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSalvarMaq} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-fazenda-dark block mb-1">Nome / Apelido do Terminal</label>
                <input
                  type="text"
                  required
                  value={maqForm.apelido}
                  onChange={e => setMaqForm({ ...maqForm, apelido: e.target.value })}
                  placeholder="Ex: Maquininha Van 01 ou Delivery Tijuca"
                  className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Provedor / Operadora</label>
                  <select
                    value={maqForm.provedor}
                    onChange={e => setMaqForm({ ...maqForm, provedor: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50"
                  >
                    {PROVEDORES_MAQUININHA.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Unidade / Rota</label>
                  <select
                    value={maqForm.unidade}
                    onChange={e => setMaqForm({ ...maqForm, unidade: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50"
                  >
                    <option value="Unidade Móvel Principal">Unidade Móvel Principal</option>
                    <option value="Delivery nos Bairros">Delivery nos Bairros</option>
                    {bairros.map(b => (
                      <option key={b.id} value={`Rota ${b.bairro}`}>Rota {b.bairro}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Modelo</label>
                  <input
                    type="text"
                    value={maqForm.modelo}
                    onChange={e => setMaqForm({ ...maqForm, modelo: e.target.value })}
                    placeholder="Ex: Smart POS 4G"
                    className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50"
                  />
                </div>
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Nº Serial / Identificador</label>
                  <input
                    type="text"
                    value={maqForm.serial}
                    onChange={e => setMaqForm({ ...maqForm, serial: e.target.value })}
                    placeholder="Opcional"
                    className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Taxa Débito (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={maqForm.taxa_debito}
                    onChange={e => setMaqForm({ ...maqForm, taxa_debito: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Taxa Crédito (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={maqForm.taxa_credito}
                    onChange={e => setMaqForm({ ...maqForm, taxa_credito: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 font-mono font-bold"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!maqForm.aceita_pix_tela}
                  onChange={e => setMaqForm({ ...maqForm, aceita_pix_tela: e.target.checked })}
                  className="rounded border-amber-300 text-queijo focus:ring-queijo"
                />
                <span className="font-bold text-fazenda-dark">Gera QR Code Pix direto na tela da maquininha</span>
              </label>

              <div className="flex justify-end gap-2 pt-3 border-t border-fazenda/10">
                <button
                  type="button"
                  onClick={() => setModalMaqAberto(false)}
                  className="px-4 py-2 rounded-xl text-fazenda hover:bg-creme-100 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-black rounded-xl shadow-sm"
                >
                  Salvar Maquininha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADICIONAR CASH / TROCO */}
      {modalCashAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setModalCashAberto(false)} className="absolute inset-0 bg-fazenda-dark/60 backdrop-blur-sm" />
          <div className="relative bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-amber-200 space-y-4">
            <div className="flex items-center justify-between border-b border-fazenda/10 pb-3">
              <h3 className="font-editorial text-lg font-extrabold text-fazenda-dark">
                Adicionar Cash / Fundo de Troco
              </h3>
              <button onClick={() => setModalCashAberto(false)} className="p-1 rounded-lg text-fazenda-light hover:bg-amber-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSalvarCash} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-fazenda-dark block mb-1">Valor em Dinheiro (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  required
                  value={cashForm.valor}
                  onChange={e => setCashForm({ ...cashForm, valor: e.target.value })}
                  placeholder="Ex: 150.00"
                  className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 text-base font-black font-mono"
                />
              </div>
              <div>
                <label className="font-bold text-fazenda-dark block mb-1">Descrição</label>
                <input
                  type="text"
                  required
                  value={cashForm.descricao}
                  onChange={e => setCashForm({ ...cashForm, descricao: e.target.value })}
                  placeholder="Ex: Fundo de troco Van — Rota Copacabana"
                  className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50"
                />
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-fazenda/10">
                <button
                  type="button"
                  onClick={() => setModalCashAberto(false)}
                  className="px-4 py-2 rounded-xl text-fazenda hover:bg-creme-100 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-pasto hover:bg-pasto-dark text-white font-black rounded-xl shadow-sm"
                >
                  Registrar Cash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: PLACA PIX IMPRIMÍVEL COM QR CODE OFICIAL */}
      {modalPlacaPixAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setModalPlacaPixAberto(false)} className="absolute inset-0 bg-fazenda-dark/70 backdrop-blur-sm" />
          <div className="relative bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border-2 border-amber-300 space-y-4 text-center">
            <button
              onClick={() => setModalPlacaPixAberto(false)}
              className="absolute top-4 right-4 p-1.5 rounded-xl text-fazenda-light hover:bg-amber-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-gradient-to-b from-creme-100 to-amber-100/60 rounded-2xl p-6 border-2 border-queijo space-y-3">
              <div className="flex items-center justify-center gap-2">
                <img src="/logo-queijin.png" alt="Queijin" className="w-10 h-10 rounded-full object-contain" />
                <div className="text-left">
                  <span className="font-editorial text-xl font-black text-fazenda-dark block leading-none">
                    Queijin
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-pasto-dark">
                    Pague com Pix na Van ⚡
                  </span>
                </div>
              </div>

              <div className="bg-white p-3 rounded-2xl inline-block shadow-md border border-amber-200">
                {qrPixUrl ? (
                  <img src={qrPixUrl} alt="QR Code Pix Queijin" className="w-52 h-52 mx-auto" />
                ) : (
                  <div className="w-52 h-52 flex items-center justify-center text-xs text-fazenda-light">
                    Gerando QR Code...
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <p className="text-xs font-black text-fazenda-dark">{pagamentosConfig.pix.recebedor}</p>
                <p className="text-[11px] font-mono font-bold text-fazenda bg-white/80 py-1 px-3 rounded-lg inline-block border border-amber-200">
                  Chave ({pagamentosConfig.pix.tipo_chave}): {pagamentosConfig.pix.chave}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => copiarCodigoPix(payloadPixAtual || pagamentosConfig.pix.chave)}
                className="py-2.5 px-3 bg-creme-100 hover:bg-amber-100 text-fazenda-dark font-bold text-xs rounded-xl border border-amber-200 flex items-center justify-center gap-1.5"
              >
                {copiouPix ? <Check className="w-4 h-4 text-pasto" /> : <Copy className="w-4 h-4" />}
                <span>{copiouPix ? 'Copiado!' : 'Copiar Pix'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="py-2.5 px-3 bg-fazenda-dark hover:bg-fazenda text-white font-black text-xs rounded-xl flex items-center justify-center gap-1.5"
              >
                <Printer className="w-4 h-4 text-queijo" />
                <span>Imprimir Placa</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
