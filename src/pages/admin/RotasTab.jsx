import React, { useState } from 'react';
import { useQueijin } from '../../context/QueijinContext';
import { MapPin, Clock, Truck, Plus, Edit2, Trash2, CheckCircle2, X } from 'lucide-react';

export default function RotasTab() {
  const { bairros, setBairros } = useQueijin();
  const [modalAberto, setModalAberto] = useState(false);
  const [bairroEditando, setBairroEditando] = useState(null);

  const [form, setForm] = useState({
    bairro: '',
    dia_semana: 'Quarta-feira',
    data_parada: new Date().toISOString().split('T')[0],
    horario_inicio: '08:00',
    horario_fim: '13:00',
    ponto_referencia: '',
    taxa_delivery: 7.00
  });

  const abrirModalNovo = () => {
    setBairroEditando(null);
    setForm({
      bairro: '',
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
    setForm({ ...b });
    setModalAberto(true);
  };

  const handleSalvar = (e) => {
    e.preventDefault();
    if (bairroEditando) {
      setBairros(prev => prev.map(b => b.id === bairroEditando.id ? { ...b, ...form, taxa_delivery: Number(form.taxa_delivery) } : b));
    } else {
      const novo = {
        ...form,
        id: `bairro-${Date.now()}`,
        status: 'agenda',
        ativo: true,
        taxa_delivery: Number(form.taxa_delivery)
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl font-extrabold text-fazenda-dark flex items-center gap-2">
            <MapPin className="w-6 h-6 text-queijo" />
            Gestão de Rotas & Paradas nos Bairros
          </h2>
          <p className="text-xs text-fazenda-light">
            Configure os dias de parada, horários, pontos fixos da van e taxas de delivery de cada região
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

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {bairros.map(b => (
          <div key={b.id} className="bg-white rounded-3xl p-5 border border-amber-200/80 shadow-sm space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase px-2.5 py-0.5 rounded-lg bg-amber-100 text-fazenda">
                  {b.dia_semana}
                </span>
                <span className="text-xs font-bold text-pasto-dark">
                  Taxa Delivery: R$ {b.taxa_delivery.toFixed(2)}
                </span>
              </div>

              <h3 className="font-editorial text-xl font-bold text-fazenda-dark mt-2">
                {b.bairro}
              </h3>

              <div className="space-y-1.5 text-xs text-fazenda-dark mt-2">
                <p>
                  <strong className="text-fazenda">Ponto:</strong> {b.ponto_referencia}
                </p>
                <p className="text-fazenda-light flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-queijo" /> Horário: {b.horario_inicio} às {b.horario_fim}
                </p>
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
          
          <div className="relative bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-amber-200 animate-in zoom-in-95 space-y-4">
            <div className="flex items-center justify-between border-b border-fazenda/10 pb-3">
              <h3 className="font-editorial text-lg font-bold text-fazenda-dark">
                {bairroEditando ? 'Editar Parada' : 'Nova Parada de Bairro'}
              </h3>
              <button onClick={() => setModalAberto(false)} className="p-1 rounded-lg text-fazenda-light hover:bg-amber-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSalvar} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-fazenda-dark block mb-1">Nome do Bairro</label>
                <input
                  type="text"
                  required
                  value={form.bairro}
                  onChange={e => setForm({ ...form, bairro: e.target.value })}
                  placeholder="Ex: Ipanema ou Recreio"
                  className="w-full p-2 rounded-xl border border-amber-200 bg-creme-50"
                />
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
