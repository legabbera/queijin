import React, { useState } from 'react';
import { useQueijin } from '../../context/QueijinContext';
import {
  MapPin,
  Clock,
  Plus,
  Edit2,
  Trash2,
  X,
  Users,
  Link2,
  Copy,
  Check,
  ExternalLink
} from 'lucide-react';

export default function RotasTab() {
  const { bairros, setBairros } = useQueijin();
  const [modalAberto, setModalAberto] = useState(false);
  const [bairroEditando, setBairroEditando] = useState(null);
  const [linkCopiadoId, setLinkCopiadoId] = useState(null);

  const [form, setForm] = useState({
    bairro: '',
    grupo_codigo: '',
    grupo_whatsapp_link: '',
    dia_semana: 'Quarta-feira',
    data_parada: new Date().toISOString().split('T')[0],
    horario_inicio: '08:00',
    horario_fim: '13:00',
    ponto_referencia: '',
    taxa_delivery: 7.00
  });

  const gerarCodigoSugerido = (nomeBairro) => {
    const limpo = (nomeBairro || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z]/g, '')
      .toUpperCase()
      .slice(0, 3);
    return limpo ? `#${limpo}01` : '';
  };

  const abrirModalNovo = () => {
    setBairroEditando(null);
    setForm({
      bairro: '',
      grupo_codigo: '',
      grupo_whatsapp_link: '',
      dia_semana: 'Sábado',
      data_parada: new Date().toISOString().split('T')[0],
      horario_inicio: '08:00',
      horario_fim: '13:00',
      ponto_referencia: '',
      taxa_delivery: 7.00
    });
    setModalAberto(true);
  };

  const abrirModalEditar = (b) => {
    setBairroEditando(b);
    setForm({
      ...b,
      grupo_codigo: b.grupo_codigo || gerarCodigoSugerido(b.bairro),
      grupo_whatsapp_link: b.grupo_whatsapp_link || ''
    });
    setModalAberto(true);
  };

  const handleSalvar = (e) => {
    e.preventDefault();
    const codigoNormalizado = form.grupo_codigo
      ? (form.grupo_codigo.startsWith('#') ? form.grupo_codigo.toUpperCase() : `#${form.grupo_codigo.toUpperCase()}`)
      : gerarCodigoSugerido(form.bairro);

    const payload = {
      ...form,
      grupo_codigo: codigoNormalizado,
      grupo_whatsapp_link: (form.grupo_whatsapp_link || '').trim(),
      taxa_delivery: Number(form.taxa_delivery)
    };

    if (bairroEditando) {
      setBairros(prev => prev.map(b => b.id === bairroEditando.id ? { ...b, ...payload } : b));
    } else {
      const novo = {
        ...payload,
        id: `bairro-${Date.now()}`,
        status: 'agenda',
        ativo: true
      };
      setBairros(prev => [...prev, novo]);
    }
    setModalAberto(false);
  };

  const handleExcluir = (id) => {
    if (confirm('Deseja excluir esta parada?')) {
      setBairros(prev => prev.filter(b => b.id !== id));
    }
  };

  const copiarLinkGrupo = (b) => {
    if (!b.grupo_whatsapp_link) return;
    navigator.clipboard?.writeText(b.grupo_whatsapp_link);
    setLinkCopiadoId(b.id);
    setTimeout(() => setLinkCopiadoId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl font-extrabold text-fazenda-dark flex items-center gap-2">
            <MapPin className="w-6 h-6 text-queijo" />
            Gestão de Rotas, Paradas &amp; Grupos WhatsApp
          </h2>
          <p className="text-xs text-fazenda-light">
            Configure os dias de parada, horários, pontos da van e o link do Grupo VIP (#bairro001) de cada região
          </p>
        </div>

        <button
          onClick={abrirModalNovo}
          className="px-4 py-2.5 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Adicionar Novo Bairro / Parada</span>
        </button>
      </div>

      {/* Dica de Organização da Comunidade */}
      <div className="bg-gradient-to-r from-green-50 via-creme-50 to-amber-50 rounded-2xl p-4 border border-pasto/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-pasto/15 text-pasto-dark flex items-center justify-center flex-shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div className="text-xs">
            <p className="font-extrabold text-fazenda-dark">
              Estrutura Recomendada: Comunidade WhatsApp + 1 Grupo Silencioso por Bairro
            </p>
            <p className="text-fazenda-light mt-0.5 leading-relaxed">
              Cadastre abaixo o código (ex.: <strong className="font-mono text-fazenda-dark">#TIJ01</strong>) e o link de convite oficial do grupo. O botão de entrada aparece automaticamente no <strong>pós-reserva</strong> do cliente e no <strong>CRM (1 clique)</strong>.
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {bairros.map(b => (
          <div key={b.id} className="bg-white rounded-3xl p-5 border border-amber-200/80 shadow-sm space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black uppercase px-2.5 py-0.5 rounded-lg bg-amber-100 text-fazenda">
                  {b.dia_semana}
                </span>
                <span className="text-xs font-bold text-pasto-dark">
                  Delivery: R$ {b.taxa_delivery.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 mt-2.5">
                <h3 className="font-editorial text-xl font-bold text-fazenda-dark">
                  {b.bairro}
                </h3>
                {b.grupo_codigo && (
                  <span className="px-2 py-0.5 rounded-md bg-fazenda-dark text-queijo font-mono text-[11px] font-black">
                    {b.grupo_codigo}
                  </span>
                )}
              </div>

              <div className="space-y-1.5 text-xs text-fazenda-dark mt-2">
                <p>
                  <strong className="text-fazenda">Ponto:</strong> {b.ponto_referencia}
                </p>
                <p className="text-fazenda-light flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-queijo" /> Horário: {b.horario_inicio} às {b.horario_fim}
                </p>
              </div>

              {/* Bloco do Grupo WhatsApp */}
              <div className="mt-3 p-3 rounded-2xl bg-creme-50 border border-amber-200/70 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-pasto-dark flex items-center gap-1">
                    <Link2 className="w-3.5 h-3.5" /> Grupo WhatsApp
                  </span>
                  {b.grupo_whatsapp_link ? (
                    <span className="text-[10px] font-bold text-pasto-dark bg-green-100 px-2 py-0.5 rounded-full">
                      Ativo
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                      Sem link
                    </span>
                  )}
                </div>

                {b.grupo_whatsapp_link ? (
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-mono text-fazenda-light truncate">
                      {b.grupo_whatsapp_link}
                    </p>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => copiarLinkGrupo(b)}
                        className="p-1.5 rounded-lg bg-white hover:bg-amber-100 text-fazenda border border-amber-200 transition-colors"
                        title="Copiar link do grupo"
                      >
                        {linkCopiadoId === b.id ? (
                          <Check className="w-3.5 h-3.5 text-pasto" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <a
                        href={b.grupo_whatsapp_link}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg bg-white hover:bg-green-100 text-pasto-dark border border-amber-200 transition-colors"
                        title="Abrir link do grupo"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-fazenda-light">
                    Clique em <strong>Editar</strong> para colar o link de convite do grupo deste bairro.
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-fazenda/10">
              <button
                onClick={() => abrirModalEditar(b)}
                className="px-3 py-1.5 text-xs text-fazenda hover:bg-amber-100 rounded-xl font-bold flex items-center gap-1"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Editar</span>
              </button>

              <button
                onClick={() => handleExcluir(b.id)}
                className="p-1.5 text-red-500 hover:bg-red-50 rounded-xl"
                title="Excluir"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setModalAberto(false)} className="absolute inset-0 bg-fazenda-dark/60 backdrop-blur-sm" />

          <div className="relative bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-amber-200 animate-in zoom-in-95 space-y-4">
            <div className="flex items-center justify-between border-b border-fazenda/10 pb-3">
              <h3 className="font-editorial text-lg font-bold text-fazenda-dark">
                {bairroEditando ? 'Editar Parada & Grupo' : 'Nova Parada de Bairro'}
              </h3>
              <button onClick={() => setModalAberto(false)} className="p-1 rounded-lg text-fazenda-light hover:bg-amber-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSalvar} className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="font-bold text-fazenda-dark block mb-1">Nome do Bairro</label>
                  <input
                    type="text"
                    required
                    value={form.bairro}
                    onChange={e => {
                      const novoNome = e.target.value;
                      setForm(prev => ({
                        ...prev,
                        bairro: novoNome,
                        grupo_codigo: bairroEditando ? prev.grupo_codigo : gerarCodigoSugerido(novoNome)
                      }));
                    }}
                    placeholder="Ex: Ipanema ou Recreio"
                    className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50"
                  />
                </div>
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Código Grupo</label>
                  <input
                    type="text"
                    value={form.grupo_codigo}
                    onChange={e => setForm({ ...form, grupo_codigo: e.target.value.toUpperCase() })}
                    placeholder="#IPA01"
                    className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50 font-mono font-bold uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Dia da Semana</label>
                  <select
                    value={form.dia_semana}
                    onChange={e => setForm({ ...form, dia_semana: e.target.value })}
                    className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50"
                  >
                    <option>Segunda-feira</option>
                    <option>Terça-feira</option>
                    <option>Quarta-feira</option>
                    <option>Quinta-feira</option>
                    <option>Sexta-feira</option>
                    <option>Sábado</option>
                    <option>Domingo</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Taxa de Delivery (R$)</label>
                  <input
                    type="number"
                    step="0.50"
                    required
                    value={form.taxa_delivery}
                    onChange={e => setForm({ ...form, taxa_delivery: e.target.value })}
                    className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-fazenda-dark block mb-1">Ponto de Estacionamento da Van</label>
                <input
                  type="text"
                  required
                  value={form.ponto_referencia}
                  onChange={e => setForm({ ...form, ponto_referencia: e.target.value })}
                  placeholder="Ex: Praça General Osório (em frente à feira)"
                  className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Início</label>
                  <input
                    type="time"
                    value={form.horario_inicio}
                    onChange={e => setForm({ ...form, horario_inicio: e.target.value })}
                    className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50"
                  />
                </div>
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Fim</label>
                  <input
                    type="time"
                    value={form.horario_fim}
                    onChange={e => setForm({ ...form, horario_fim: e.target.value })}
                    className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50"
                  />
                </div>
              </div>

              {/* Link do Grupo VIP do WhatsApp */}
              <div className="p-3 rounded-2xl bg-green-50/70 border border-pasto/30 space-y-1.5">
                <label className="font-black text-pasto-dark flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  Link de Convite do Grupo WhatsApp ({form.grupo_codigo || '#BAIRRO01'})
                </label>
                <input
                  type="url"
                  value={form.grupo_whatsapp_link}
                  onChange={e => setForm({ ...form, grupo_whatsapp_link: e.target.value })}
                  placeholder="https://chat.whatsapp.com/..."
                  className="w-full p-2 rounded-xl border border-pasto/30 bg-white font-mono text-[11px]"
                />
                <p className="text-[10px] text-fazenda-light leading-snug">
                  Exibido automaticamente no botão pós-reserva do cliente e usado pelo CRM para convidar em 1 clique.
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-fazenda/10">
                <button
                  type="button"
                  onClick={() => setModalAberto(false)}
                  className="px-4 py-2 rounded-xl text-fazenda hover:bg-creme-100 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-black rounded-xl shadow-sm"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
