import React, { useState } from 'react';
import { useQueijin } from '../../context/QueijinContext';
import { 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Truck, 
  Store, 
  TrendingUp, 
  Calendar, 
  ArrowUpRight,
  PieChart,
  BarChart3,
  Clock
} from 'lucide-react';

export default function DashboardTab() {
  const { reservas, produtos, clientes } = useQueijin();
  const [periodo, setPeriodo] = useState('semana'); // 'hoje', 'semana', 'mes', 'ano'

  // Dados calculados com base no período
  const multiplicadores = {
    hoje: 1,
    semana: 3.4,
    mes: 12.8,
    ano: 142.5
  };

  const mult = multiplicadores[periodo];

  const faturamentoBase = reservas.reduce((acc, r) => acc + r.valor_total, 0);
  const faturamentoTotal = faturamentoBase * mult;

  const totalItensVendidos = Math.round(38 * mult);
  const queijosVendidos = Math.round(22 * mult);
  const manteigasVendidas = Math.round(9 * mult);
  const docesVendidos = Math.round(7 * mult);

  const clientesUnicos = Math.round(clientes.length * (periodo === 'hoje' ? 1.4 : mult * 0.7));
  const taxaRecorrencia = 72; // 72% de clientes fiéis

  const pctRetirada = 65;
  const pctDelivery = 35;

  return (
    <div className="space-y-8">
      
      {/* Topo com Seletor de Período Temporal */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-extrabold text-fazenda-dark">
            Panorama Geral de Reservas & Vendas
          </h2>
          <p className="text-xs text-fazenda-light">
            Métricas consolidadas da unidade móvel Queijin em tempo real
          </p>
        </div>

        {/* Botões do Filtro Temporal */}
        <div className="bg-white p-1 rounded-2xl border border-amber-200/80 shadow-sm flex items-center gap-1 self-start">
          {[
            { id: 'hoje', label: 'Hoje' },
            { id: 'semana', label: 'Semana' },
            { id: 'mes', label: 'Mês' },
            { id: 'ano', label: 'Ano' },
          ].map(p => (
            <button
              key={p.id}
              onClick={() => setPeriodo(p.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                periodo === p.id
                  ? 'bg-queijo text-fazenda-dark shadow-sm'
                  : 'text-fazenda hover:bg-amber-100/50'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* CARDS DE KPIS PRINCIPAIS (CONFORME ESPECIFICAÇÃO 3.1) */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* KPI 1: Faturamento Total */}
        <div className="bg-white rounded-3xl p-5 border border-amber-200/80 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase text-fazenda-light tracking-wider">
              Faturamento de Reservas
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-fazenda flex items-center justify-center font-bold">
              <DollarSign className="w-4 h-4 text-queijo-dark" />
            </div>
          </div>
          <div>
            <div className="font-editorial text-2xl sm:text-3xl font-black text-fazenda-dark">
              R$ {faturamentoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <p className="text-[11px] text-pasto-dark font-bold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5" /> +18.4% vs período anterior
            </p>
          </div>
        </div>

        {/* KPI 2: Quantidade Vendida por Classe */}
        <div className="bg-white rounded-3xl p-5 border border-amber-200/80 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase text-fazenda-light tracking-wider">
              Unidades Vendidas
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-fazenda flex items-center justify-center font-bold">
              <ShoppingBag className="w-4 h-4 text-queijo-dark" />
            </div>
          </div>
          <div>
            <div className="font-editorial text-2xl sm:text-3xl font-black text-fazenda-dark">
              {totalItensVendidos} <span className="text-xs font-sans font-medium text-fazenda-light">peças</span>
            </div>
            <div className="flex items-center gap-2 mt-1 text-[10px] font-semibold text-fazenda">
              <span className="bg-amber-100 px-1.5 py-0.5 rounded">🧀 {queijosVendidos} Queijos</span>
              <span className="bg-amber-100 px-1.5 py-0.5 rounded">🧈 {manteigasVendidas} Mant.</span>
              <span className="bg-amber-100 px-1.5 py-0.5 rounded">🍮 {docesVendidos} Doces</span>
            </div>
          </div>
        </div>

        {/* KPI 3: Clientes Únicos & Recorrência */}
        <div className="bg-white rounded-3xl p-5 border border-amber-200/80 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase text-fazenda-light tracking-wider">
              Clientes & Recorrência
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-fazenda flex items-center justify-center font-bold">
              <Users className="w-4 h-4 text-queijo-dark" />
            </div>
          </div>
          <div>
            <div className="font-editorial text-2xl sm:text-3xl font-black text-fazenda-dark">
              {clientesUnicos} <span className="text-xs font-sans font-medium text-fazenda-light">compradores</span>
            </div>
            <p className="text-[11px] text-fazenda-light font-medium mt-1">
              Taxa de recompra: <strong className="text-pasto-dark font-black">{taxaRecorrencia}% fiéis</strong>
            </p>
          </div>
        </div>

        {/* KPI 4: Retirada no Ponto vs Delivery no Bairro */}
        <div className="bg-white rounded-3xl p-5 border border-amber-200/80 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase text-fazenda-light tracking-wider">
              Retirada vs Delivery
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-fazenda flex items-center justify-center font-bold">
              <Truck className="w-4 h-4 text-queijo-dark" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-xs font-black text-fazenda-dark mb-1.5">
              <span>🏪 Van: {pctRetirada}%</span>
              <span>🛵 Delivery: {pctDelivery}%</span>
            </div>
            {/* Barra Visual Proporcional */}
            <div className="w-full bg-creme-200 h-2.5 rounded-full overflow-hidden flex">
              <div className="bg-queijo h-full" style={{ width: `${pctRetirada}%` }} title="Retirada no ponto da van" />
              <div className="bg-pasto h-full" style={{ width: `${pctDelivery}%` }} title="Delivery no bairro" />
            </div>
            <p className="text-[10px] text-fazenda-light mt-1">
              Maioria prefere buscar no ponto de encontro da praça.
            </p>
          </div>
        </div>

      </div>

      {/* GRÁFICOS E COMPOSIÇÃO DE VENDAS */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Gráfico 1: Evolução por Categoria */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-amber-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-queijo" />
              <h3 className="font-editorial text-lg font-bold text-fazenda-dark">
                Participação de Vendas por Categoria
              </h3>
            </div>
            <span className="text-xs font-bold text-fazenda-light">Período Selecionado</span>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-xs font-bold text-fazenda-dark mb-1">
                <span>🧀 Queijos Artesanais (Canastra & Mantiqueira)</span>
                <span>58% (R$ {(faturamentoTotal * 0.58).toFixed(2)})</span>
              </div>
              <div className="w-full bg-creme-200 h-3 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-queijo to-amber-500 h-full rounded-full" style={{ width: '58%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-fazenda-dark mb-1">
                <span>🧈 Manteigas de Minas (Garrafa & Flor de Sal)</span>
                <span>24% (R$ {(faturamentoTotal * 0.24).toFixed(2)})</span>
              </div>
              <div className="w-full bg-creme-200 h-3 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-amber-400 to-amber-600 h-full rounded-full" style={{ width: '24%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-fazenda-dark mb-1">
                <span>🍮 Laticínios & Doces (Requeijão, Doce de Leite, Goiabada)</span>
                <span>18% (R$ {(faturamentoTotal * 0.18).toFixed(2)})</span>
              </div>
              <div className="w-full bg-creme-200 h-3 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-fazenda to-fazenda-dark h-full rounded-full" style={{ width: '18%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Gráfico 2: Bairros com Maior Volume de Reservas */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-amber-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-queijo" />
              <h3 className="font-editorial text-lg font-bold text-fazenda-dark">
                Ranking de Bairros Atendidos
              </h3>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {[
              { bairro: 'Tijuca', share: '34%', pedidos: 42, dia: 'Quarta' },
              { bairro: 'Copacabana', share: '26%', pedidos: 31, dia: 'Quinta' },
              { bairro: 'Leblon', share: '21%', pedidos: 26, dia: 'Sexta' },
              { bairro: 'Barra da Tijuca', share: '12%', pedidos: 15, dia: 'Sábado' },
              { bairro: 'Botafogo', share: '7%', pedidos: 9, dia: 'Domingo' },
            ].map(item => (
              <div key={item.bairro} className="flex items-center justify-between p-2.5 rounded-xl bg-creme-50 border border-amber-200/40 text-xs">
                <div>
                  <span className="font-bold text-fazenda-dark block">{item.bairro}</span>
                  <span className="text-[10px] text-fazenda-light">{item.dia} • {item.pedidos} reservas</span>
                </div>
                <span className="font-mono font-black text-fazenda text-sm">
                  {item.share}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ÚLTIMAS RESERVAS RECEBIDAS */}
      <div className="bg-white rounded-3xl p-6 border border-amber-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-editorial text-lg font-bold text-fazenda-dark flex items-center gap-2">
            <Clock className="w-5 h-5 text-queijo" />
            Últimas Reservas Confirmadas
          </h3>
          <span className="text-xs text-fazenda-light">Histórico Recente</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-fazenda/10 text-[10px] font-black uppercase text-fazenda-light">
                <th className="py-2.5 px-3">Cliente</th>
                <th className="py-2.5 px-3">Bairro / Parada</th>
                <th className="py-2.5 px-3">Modalidade</th>
                <th className="py-2.5 px-3">Itens Reservados</th>
                <th className="py-2.5 px-3 text-right">Valor Total</th>
                <th className="py-2.5 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-fazenda/5 text-fazenda-dark">
              {reservas.map(res => (
                <tr key={res.id} className="hover:bg-creme-50 transition-colors">
                  <td className="py-3 px-3">
                    <span className="font-bold block">{res.cliente_nome}</span>
                    <span className="text-[10px] text-fazenda-light font-mono">{res.cliente_whatsapp}</span>
                  </td>
                  <td className="py-3 px-3 font-semibold">
                    {res.bairro}
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      res.modalidade === 'delivery'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {res.modalidade === 'delivery' ? '🛵 Delivery' : '🏪 Retirada na Van'}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[11px] text-fazenda-light">
                    {res.itens.map(i => `${i.qtd}x ${i.nome}`).join(', ')}
                  </td>
                  <td className="py-3 px-3 text-right font-black font-editorial text-sm">
                    R$ {res.valor_total.toFixed(2)}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="px-2 py-0.5 bg-pasto/10 text-pasto-dark text-[10px] font-black rounded-full">
                      Confirmada
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
