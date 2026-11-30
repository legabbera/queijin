import React, { useState } from 'react';
import { useQueijin } from '../../context/QueijinContext';
import { 
  Users, 
  Award, 
  Gift, 
  Sparkles, 
  MessageCircle, 
  CheckCircle2, 
  Settings, 
  Search,
  Plus
} from 'lucide-react';

export default function CrmTab() {
  const { clientes, fidelidadeConfig, atualizarMetaFidelidade } = useQueijin();
  const [busca, setBusca] = useState('');
  const [metaTemporaria, setMetaTemporaria] = useState(fidelidadeConfig.meta_compras);
  const [salvouMeta, setSalvouMeta] = useState(false);

  const handleSalvarMeta = () => {
    atualizarMetaFidelidade(metaTemporaria);
    setSalvouMeta(true);
    setTimeout(() => setSalvouMeta(false), 2000);
  };

  const aniversariantesMes = clientes.filter(c => c.aniversariante_mes);

  const enviarParabensWhatsApp = (cliente) => {
    const msg = `🎂 *PARABÉNS DA FAMÍLIA QUEIJIN!* 🧀\n\nOlá, ${cliente.nome.split(' ')[0]}! Vimos que você faz aniversário este mês e preparamos um presente especial para você!\n\nUse o cupom *${fidelidadeConfig.codigo_aniversario}* e ganhe *${fidelidadeConfig.cupom_aniversario_porcentagem}% DE DESCONTO* na sua próxima reserva na van do seu bairro (${cliente.bairro_preferido}).\n\nEsperamos você! Um abraço bem queijeiro! ✨`;
    const url = `https://wa.me/${cliente.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const clientesFiltrados = clientes.filter(c => 
    c.nome.toLowerCase().includes(busca.toLowerCase()) || 
    c.bairro_preferido.toLowerCase().includes(busca.toLowerCase()) ||
    c.whatsapp.includes(busca)
  );

  return (
    <div className="space-y-8">
      
      {/* Topo do CRM */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl font-extrabold text-fazenda-dark flex items-center gap-2">
            <Users className="w-6 h-6 text-queijo" />
            CRM de Clientes & Programa de Fidelidade
          </h2>
          <p className="text-xs text-fazenda-light">
            Monitore o histórico de compras, selos de fidelidade e clientes aniversariantes do mês
          </p>
        </div>
      </div>

      {/* BLOCO 1: AUTOMAÇÃO DE ANIVERSARIANTES DO MÊS */}
      <div className="bg-gradient-to-r from-amber-100 via-creme-100 to-amber-200/50 rounded-3xl p-6 border border-amber-300 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-400 text-fazenda-dark flex items-center justify-center text-xl shadow-sm">
            🎂
          </div>
          <div>
            <h3 className="font-editorial text-lg font-bold text-fazenda-dark">
              Aniversariantes do Mês ({aniversariantesMes.length} clientes identificados)
            </h3>
            <p className="text-xs text-fazenda">
              Envie mensagem de felicitação com cupom de {fidelidadeConfig.cupom_aniversario_porcentagem}% OFF para resgatar na próxima parada
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
          {aniversariantesMes.map(cli => (
            <div key={cli.id} className="bg-white rounded-2xl p-4 border border-amber-200/80 shadow-sm flex items-center justify-between gap-3">
              <div>
                <span className="font-bold text-fazenda-dark block text-xs">{cli.nome}</span>
                <span className="text-[10px] text-fazenda-light block">
                  {cli.bairro_preferido} • {cli.whatsapp}
                </span>
                <span className="text-[10px] text-pasto-dark font-black mt-1 inline-block">
                  {cli.selos_fidelidade}/{fidelidadeConfig.meta_compras} selos
                </span>
              </div>

              <button
                onClick={() => enviarParabensWhatsApp(cli)}
                className="p-2.5 bg-pasto hover:bg-pasto-dark text-white rounded-xl shadow-sm transition-all flex items-center gap-1.5 text-xs font-bold flex-shrink-0"
                title="Disparar Parabéns no WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Enviar Cupom</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* BLOCO 2: CONFIGURAÇÃO FLEXÍVEL DA META DE FIDELIDADE (CONFORME 3.3) */}
      <div className="bg-white rounded-3xl p-6 border border-amber-200/80 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-queijo" />
          <h3 className="font-editorial text-lg font-bold text-fazenda-dark">
            Configuração da Regra do Cartão Fidelidade
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="text-xs font-bold text-fazenda-dark block mb-1">
              Meta de Compras para Completar o Cartão:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="3"
                max="20"
                value={metaTemporaria}
                onChange={(e) => setMetaTemporaria(e.target.value)}
                className="w-28 p-2.5 rounded-xl border border-amber-200 bg-creme-50 text-sm font-black text-fazenda-dark font-mono text-center"
              />
              <span className="text-xs text-fazenda-light">compras na van</span>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-fazenda-dark block mb-1">
              Recompensa Definida:
            </label>
            <p className="text-xs text-fazenda font-medium p-2.5 rounded-xl bg-creme-50 border border-amber-200">
              {fidelidadeConfig.recompensa_descricao}
            </p>
          </div>

          <div>
            <button
              onClick={handleSalvarMeta}
              className="w-full sm:w-auto px-5 py-2.5 bg-queijo hover:bg-queijo-dark text-fazenda-dark font-black text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5"
            >
              <span>{salvouMeta ? '✓ Meta Salva com Sucesso!' : 'Salvar Nova Meta'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* TABELA DE CLIENTES */}
      <div className="bg-white rounded-3xl border border-amber-200/80 shadow-sm overflow-hidden space-y-3 p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-editorial text-lg font-bold text-fazenda-dark">
            Base de Clientes Ativos ({clientes.length})
          </h3>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-fazenda-light" />
            <input
              type="text"
              placeholder="Buscar cliente, bairro ou telefone..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-amber-200 bg-creme-50 focus:outline-none focus:ring-2 focus:ring-queijo text-fazenda-dark"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-fazenda/10 text-[10px] font-black uppercase text-fazenda-light">
                <th className="py-2.5 px-3">Cliente</th>
                <th className="py-2.5 px-3">Bairro Preferido</th>
                <th className="py-2.5 px-3 text-center">Selos Acumulados</th>
                <th className="py-2.5 px-3 text-right">Total Gasto</th>
                <th className="py-2.5 px-3 text-center">Aniversário</th>
                <th className="py-2.5 px-3 text-right">WhatsApp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-fazenda/5 text-fazenda-dark">
              {clientesFiltrados.map(cli => (
                <tr key={cli.id} className="hover:bg-creme-50 transition-colors">
                  <td className="py-3 px-3">
                    <span className="font-bold block">{cli.nome}</span>
                    <span className="text-[10px] text-fazenda-light">{cli.whatsapp}</span>
                  </td>

                  <td className="py-3 px-3 font-medium">
                    {cli.bairro_preferido}
                  </td>

                  <td className="py-3 px-3 text-center">
                    <span className="px-2.5 py-0.5 rounded-full font-black text-[11px] bg-amber-100 text-fazenda-dark">
                      🧀 {cli.selos_fidelidade}/{fidelidadeConfig.meta_compras}
                    </span>
                  </td>

                  <td className="py-3 px-3 text-right font-black font-editorial">
                    R$ {cli.total_gasto.toFixed(2)}
                  </td>

                  <td className="py-3 px-3 text-center">
                    {cli.aniversariante_mes ? (
                      <span className="px-2 py-0.5 bg-amber-200 text-fazenda-dark text-[10px] font-black rounded-full">
                        🎂 Este Mês!
                      </span>
                    ) : (
                      <span className="text-[10px] text-fazenda-light">
                        {cli.data_nascimento.split('-').reverse().slice(0, 2).join('/')}
                      </span>
                    )}
                  </td>

                  <td className="py-3 px-3 text-right">
                    <a
                      href={`https://wa.me/${cli.whatsapp.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-pasto hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Conversar</span>
                    </a>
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
