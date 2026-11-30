import React, { useState } from 'react';
import { useQueijin } from '../../context/QueijinContext';
import { 
  Plus, 
  Package, 
  AlertTriangle, 
  CheckCircle2, 
  Edit2, 
  Trash2, 
  Search, 
  Zap,
  Calendar,
  X
} from 'lucide-react';

export default function ProdutosTab() {
  const { produtos, salvarProduto, excluirProduto } = useQueijin();
  const [busca, setBusca] = useState('');
  const [filtroClasse, setFiltroClasse] = useState('Todas');
  
  // Modal de Cadastro/Edição
  const [modalAberto, setModalAberto] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState(null);

  // Form State
  const [form, setForm] = useState({
    nome: '',
    classe: 'Queijos',
    peso_label: 'Peça ~1kg',
    preco_tabela: 70.00,
    estoque_atual: 20,
    lote: '',
    data_validade: '',
    descricao: '',
    imagem: '🧀',
    destaque: false
  });

  const abrirModalNovo = () => {
    setProdutoEditando(null);
    setForm({
      nome: '',
      classe: 'Queijos',
      peso_label: 'Peça ~1kg',
      preco_tabela: 70.00,
      estoque_atual: 20,
      lote: `L-${Math.floor(100 + Math.random() * 900)}`,
      data_validade: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      descricao: '',
      imagem: '🧀',
      destaque: false
    });
    setModalAberto(true);
  };

  const abrirModalEditar = (prod) => {
    setProdutoEditando(prod);
    setForm({ ...prod });
    setModalAberto(true);
  };

  const handleSalvar = (e) => {
    e.preventDefault();
    salvarProduto({
      ...form,
      id: produtoEditando ? produtoEditando.id : undefined,
      preco_tabela: Number(form.preco_tabela),
      estoque_atual: Number(form.estoque_atual)
    });
    setModalAberto(false);
  };

  // Calcular dias restantes de validade
  const calcularDiasRestantes = (dataValidade) => {
    if (!dataValidade) return 999;
    const diff = new Date(dataValidade).getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const produtosFiltrados = produtos.filter(p => {
    const matchClasse = filtroClasse === 'Todas' || p.classe === filtroClasse;
    const matchBusca = p.nome.toLowerCase().includes(busca.toLowerCase()) || 
                       p.lote.toLowerCase().includes(busca.toLowerCase());
    return matchClasse && matchBusca;
  });

  const itensAlerta = produtos.filter(p => calcularDiasRestantes(p.data_validade) <= 7);

  return (
    <div className="space-y-6">
      
      {/* Topo com Ações */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl font-extrabold text-fazenda-dark flex items-center gap-2">
            <Package className="w-6 h-6 text-queijo" />
            Controle de Produtos, Preços & Lotes
          </h2>
          <p className="text-xs text-fazenda-light">
            Monitore o estoque por data de validade para evitar perdas e lançar promoções nos bairros
          </p>
        </div>

        <button
          onClick={abrirModalNovo}
          className="px-4 py-2.5 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Cadastrar Novo Produto / Lote</span>
        </button>
      </div>

      {/* BANNER DE ALERTA DE VENCIMENTO (<= 7 DIAS) */}
      {itensAlerta.length > 0 && (
        <div className="bg-amber-500/15 border border-amber-500/40 rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center flex-shrink-0 shadow-sm mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-editorial text-base font-bold text-fazenda-dark">
                Atenção de Estoque: {itensAlerta.length} {itensAlerta.length === 1 ? 'lote próximo' : 'lotes próximos'} do vencimento (≤ 7 dias)
              </h4>
              <p className="text-xs text-fazenda-light mt-0.5">
                {itensAlerta.map(i => `${i.nome} (Lote: ${i.lote} • vence em ${calcularDiasRestantes(i.data_validade)} dias)`).join('; ')}
              </p>
            </div>
          </div>

          <button
            onClick={() => alert(`⚡ Promoção Relâmpago Notificada! O desconto de 20% para queima do lote ${itensAlerta[0]?.lote} foi enviado na pauta do WhatsApp do bairro!`)}
            className="px-4 py-2 bg-fazenda-dark hover:bg-fazenda text-creme-100 font-black text-xs rounded-xl shadow-sm flex items-center gap-1.5 flex-shrink-0 self-start md:self-center"
          >
            <Zap className="w-3.5 h-3.5 text-queijo" />
            <span>Lançar Promoção Relâmpago no WhatsApp</span>
          </button>
        </div>
      )}

      {/* Filtros e Busca */}
      <div className="bg-white p-4 rounded-2xl border border-amber-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {['Todas', 'Queijos', 'Manteigas', 'Laticinios & Doces'].map(c => (
            <button
              key={c}
              onClick={() => setFiltroClasse(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                filtroClasse === c
                  ? 'bg-fazenda text-white'
                  : 'bg-creme-100 text-fazenda-dark hover:bg-amber-100/60'
              }`}
            >
              {c === 'Todas' ? 'Todos' : c}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-fazenda-light" />
          <input
            type="text"
            placeholder="Buscar por nome ou lote..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-amber-200 bg-creme-50 focus:outline-none focus:ring-2 focus:ring-queijo text-fazenda-dark"
          />
        </div>
      </div>

      {/* TABELA DE PRODUTOS */}
      <div className="bg-white rounded-3xl border border-amber-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-creme-100/70 border-b border-fazenda/10 text-[10px] font-black uppercase text-fazenda-light">
                <th className="py-3 px-4">Produto & Classe</th>
                <th className="py-3 px-4">Peso / Lote</th>
                <th className="py-3 px-4">Preço Tabela</th>
                <th className="py-3 px-4 text-center">Estoque Atual</th>
                <th className="py-3 px-4 text-center">Vendidos</th>
                <th className="py-3 px-4">Data de Validade</th>
                <th className="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-fazenda/5 text-fazenda-dark">
              {produtosFiltrados.map(prod => {
                const diasRestantes = calcularDiasRestantes(prod.data_validade);
                const isCritico = diasRestantes <= 7;

                return (
                  <tr key={prod.id} className="hover:bg-creme-50 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{prod.imagem}</span>
                        <div>
                          <span className="font-bold block text-sm">{prod.nome}</span>
                          <span className="text-[10px] text-fazenda-light px-1.5 py-0.2 rounded bg-amber-100 font-semibold">
                            {prod.classe}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-medium">
                      <div>{prod.peso_label}</div>
                      <span className="text-[10px] font-mono font-bold text-fazenda-light">
                        {prod.lote}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-black font-editorial text-sm">
                      R$ {prod.preco_tabela.toFixed(2)}
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className={`font-mono font-bold px-2 py-0.5 rounded-lg ${
                        prod.estoque_atual <= 5 ? 'bg-red-100 text-red-700' : 'bg-creme-100 text-fazenda-dark'
                      }`}>
                        {prod.estoque_atual} un
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center font-mono font-semibold text-fazenda-light">
                      {prod.qtd_vendida} un
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-fazenda-light" />
                        <span className="font-medium">
                          {prod.data_validade.split('-').reverse().join('/')}
                        </span>
                      </div>
                      {isCritico ? (
                        <span className="inline-block mt-0.5 px-1.5 py-0.2 rounded bg-red-100 text-red-700 text-[9px] font-black uppercase">
                          ⚠️ Vence em {diasRestantes} dias!
                        </span>
                      ) : (
                        <span className="text-[10px] text-pasto-dark block mt-0.5">
                          ✓ Seguro ({diasRestantes} dias)
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => abrirModalEditar(prod)}
                          className="p-1.5 text-fazenda hover:bg-amber-100 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Deseja excluir ${prod.nome}?`)) excluirProduto(prod.id);
                          }}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Excluir"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL DE CADASTRO / EDIÇÃO */}
      {modalAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setModalAberto(false)} className="absolute inset-0 bg-fazenda-dark/60 backdrop-blur-sm" />
          
          <div className="relative bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-amber-200 animate-in zoom-in-95 space-y-5">
            <div className="flex items-center justify-between border-b border-fazenda/10 pb-4">
              <h3 className="font-editorial text-xl font-bold text-fazenda-dark">
                {produtoEditando ? 'Editar Produto / Lote' : 'Cadastrar Novo Laticínio'}
              </h3>
              <button onClick={() => setModalAberto(false)} className="p-1 rounded-lg text-fazenda-light hover:bg-amber-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSalvar} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-fazenda-dark block mb-1">Nome do Produto</label>
                <input
                  type="text"
                  required
                  value={form.nome}
                  onChange={e => setForm({ ...form, nome: e.target.value })}
                  placeholder="Ex: Queijo Canastra Real Curado"
                  className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 focus:outline-none focus:ring-2 focus:ring-queijo"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Classe</label>
                  <select
                    value={form.classe}
                    onChange={e => setForm({ ...form, classe: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 focus:outline-none focus:ring-2 focus:ring-queijo"
                  >
                    <option value="Queijos">Queijos</option>
                    <option value="Manteigas">Manteigas</option>
                    <option value="Laticinios & Doces">Laticinios & Doces</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Peso / Medida</label>
                  <input
                    type="text"
                    value={form.peso_label}
                    onChange={e => setForm({ ...form, peso_label: e.target.value })}
                    placeholder="Ex: Peça ~1kg ou Pote 400g"
                    className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 focus:outline-none focus:ring-2 focus:ring-queijo"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Preço (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={form.preco_tabela}
                    onChange={e => setForm({ ...form, preco_tabela: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 focus:outline-none focus:ring-2 focus:ring-queijo font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Estoque</label>
                  <input
                    type="number"
                    required
                    value={form.estoque_atual}
                    onChange={e => setForm({ ...form, estoque_atual: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 focus:outline-none focus:ring-2 focus:ring-queijo font-mono"
                  />
                </div>

                <div>
                  <label className="font-bold text-fazenda-dark block mb-1">Lote</label>
                  <input
                    type="text"
                    required
                    value={form.lote}
                    onChange={e => setForm({ ...form, lote: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 focus:outline-none focus:ring-2 focus:ring-queijo font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-fazenda-dark block mb-1">Data de Validade do Lote</label>
                <input
                  type="date"
                  required
                  value={form.data_validade}
                  onChange={e => setForm({ ...form, data_validade: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 focus:outline-none focus:ring-2 focus:ring-queijo"
                />
              </div>

              <div>
                <label className="font-bold text-fazenda-dark block mb-1">Descrição & História</label>
                <textarea
                  rows="2"
                  value={form.descricao}
                  onChange={e => setForm({ ...form, descricao: e.target.value })}
                  placeholder="Informações sobre maturação e sabor..."
                  className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 focus:outline-none focus:ring-2 focus:ring-queijo"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-fazenda/10">
                <button
                  type="button"
                  onClick={() => setModalAberto(false)}
                  className="px-4 py-2 rounded-xl text-fazenda hover:bg-creme-100 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-black rounded-xl shadow-md transition-all"
                >
                  Salvar Produto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
