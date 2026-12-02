import React, { useState } from 'react';
import { useQueijin } from '../../context/QueijinContext';
import {
  Users,
  MessageCircle,
  CheckCircle2,
  Settings,
  Search,
  Send,
  UserCheck,
  UserPlus,
  Clock,
  Cpu
} from 'lucide-react';

export default function CrmTab() {
  const {
    clientes,
    bairros,
    fidelidadeConfig,
    atualizarMetaFidelidade,
    marcarConviteGrupoEnviado,
    alternarStatusGrupoCliente
  } = useQueijin();

  const [busca, setBusca] = useState('');
  const [filtroGrupo, setFiltroGrupo] = useState('todos'); // 'todos' | 'fora' | 'dentro'
  const [metaTemporaria, setMetaTemporaria] = useState(fidelidadeConfig.meta_compras);
  const [salvouMeta, setSalvouMeta] = useState(false);

  const handleSalvarMeta = () => {
    atualizarMetaFidelidade(metaTemporaria);
    setSalvouMeta(true);
    setTimeout(() => setSalvouMeta(false), 2000);
  };

  const buscarInfoBairro = (nomeBairro) => {
    return bairros.find(b => b.bairro.toLowerCase() === (nomeBairro || '').toLowerCase());
  };

  const aniversariantesMes = clientes.filter(c => c.aniversariante_mes);
  const totalNoGrupo = clientes.filter(c => c.entrou_grupo).length;
  const totalForaGrupo = clientes.length - totalNoGrupo;

  const enviarParabensWhatsApp = (cliente) => {
    const msg = `🎂 *PARABÉNS DA FAMÍLIA QUEIJIN!* 🧀\n\nOlá, ${cliente.nome.split(' ')[0]}! Vimos que você faz aniversário este mês e preparamos um presente especial para você!\n\nUse o cupom *${fidelidadeConfig.codigo_aniversario}* e ganhe *${fidelidadeConfig.cupom_aniversario_porcentagem}% DE DESCONTO* na sua próxima reserva na van do seu bairro (${cliente.bairro_preferido}).\n\nEsperamos você! Um abraço bem queijeiro! ✨`;
    const url = `https://wa.me/${cliente.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  // Fase 1 (R$ 0 — Zero Ban): Envia convite personalizado 1-clique com o link oficial do grupo #bairro001
  const enviarConviteGrupoWhatsApp = (cliente) => {
    const infoBairro = buscarInfoBairro(cliente.bairro_preferido);
    const codigo = infoBairro?.grupo_codigo || '#VIP01';
    const linkGrupo = infoBairro?.grupo_whatsapp_link || 'https://queijin.vercel.app';
    const diaParada = infoBairro?.dia_semana ? ` (${infoBairro.dia_semana})` : '';

    const msg = `🧀 *OI, ${cliente.nome.split(' ')[0].toUpperCase()}! AQUI É DO QUEIJIN!* ✨\n\nCriamos o *Grupo VIP do bairro ${cliente.bairro_preferido}* (${codigo}) para avisar em primeira mão quando a nossa van chega${diaParada}, além de liberar lotes frescos e ofertas relâmpago exclusivas!\n\n🔕 _Fique tranquilo(a): o grupo é silencioso (só avisos da van, zero spam)._\n\n👉 *Toque no link abaixo para entrar:*\n${linkGrupo}\n\nEsperamos você por lá! 💛`;
    const url = `https://wa.me/${cliente.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
    marcarConviteGrupoEnviado(cliente.id);
    window.open(url, '_blank');
  };

  const clientesFiltrados = clientes.filter(c => {
    const bateBusca =
      c.nome.toLowerCase().includes(busca.toLowerCase()) ||
      c.bairro_preferido.toLowerCase().includes(busca.toLowerCase()) ||
      c.whatsapp.includes(busca);

    if (!bateBusca) return false;
    if (filtroGrupo === 'fora') return !c.entrou_grupo;
    if (filtroGrupo === 'dentro') return c.entrou_grupo;
    return true;
  });

  return (
    <div className="space-y-8">

      {/* Topo do CRM */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl font-extrabold text-fazenda-dark flex items-center gap-2">
            <Users className="w-6 h-6 text-queijo" />
            CRM de Clientes, Grupos por Bairro &amp; Fidelidade
          </h2>
          <p className="text-xs text-fazenda-light">
            Gerencie convites para os grupos #bairro001, histórico de compras, selos e aniversariantes do mês
          </p>
        </div>
      </div>

      {/* BLOCO 0: CENTRAL DE GRUPOS WHATSAPP POR BAIRRO (#bairro001) — FASE 1 (R$ 0) */}
      <div className="bg-gradient-to-br from-green-50 via-white to-amber-50/70 rounded-3xl p-6 border-2 border-pasto/30 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-pasto text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-editorial text-lg font-black text-fazenda-dark">
                  Grupos VIP por Bairro (#bairro001)
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-pasto/15 text-pasto-dark text-[10px] font-black uppercase">
                  Fase 1 Ativa • R$ 0 • Zero Ban
                </span>
              </div>
              <p className="text-xs text-fazenda-light mt-0.5 max-w-2xl">
                Clientes novos recebem o botão do grupo automaticamente no <strong>pós-reserva</strong>. Para quem ainda não entrou, envie o convite direcionado abaixo em <strong>1 clique</strong> (opt-in seguro).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="bg-white px-4 py-2.5 rounded-2xl border border-pasto/25 text-center">
              <span className="text-xl font-black text-pasto-dark block leading-none">{totalNoGrupo}</span>
              <span className="text-[10px] font-bold text-fazenda-light uppercase">No Grupo</span>
            </div>
            <div className="bg-white px-4 py-2.5 rounded-2xl border border-amber-300 text-center">
              <span className="text-xl font-black text-amber-700 block leading-none">{totalForaGrupo}</span>
              <span className="text-[10px] font-bold text-fazenda-light uppercase">Pendentes</span>
            </div>
          </div>
        </div>

        {/* Rodapé discreto do Roadmap Fase 2 (Evolution API) */}
        <div className="pt-3 border-t border-pasto/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-fazenda-light">
          <span className="inline-flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-fazenda" />
            <span>
              <strong className="text-fazenda-dark">Roadmap Fase 2:</strong> Quando o volume crescer, esta base já está pronta para plugar a <strong className="text-fazenda-dark">Evolution API</strong> (VPS própria + chip secundário) com disparo automático.
            </span>
          </span>
          <span className="font-mono text-[10px] font-bold text-pasto-dark">
            {bairros.filter(b => b.grupo_whatsapp_link).length}/{bairros.length} bairros com link ativo
          </span>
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

      {/* TABELA DE CLIENTES + CONTROLE DE GRUPOS POR BAIRRO */}
      <div className="bg-white rounded-3xl border border-amber-200/80 shadow-sm overflow-hidden space-y-4 p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-editorial text-lg font-bold text-fazenda-dark mr-2">
              Base de Clientes ({clientes.length})
            </h3>

            {/* Filtros de Status do Grupo */}
            <div className="inline-flex rounded-xl bg-creme-100 p-1 border border-amber-200/70 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setFiltroGrupo('todos')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  filtroGrupo === 'todos' ? 'bg-fazenda-dark text-white shadow-sm' : 'text-fazenda hover:text-fazenda-dark'
                }`}
              >
                Todos ({clientes.length})
              </button>
              <button
                type="button"
                onClick={() => setFiltroGrupo('fora')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  filtroGrupo === 'fora' ? 'bg-amber-500 text-white shadow-sm' : 'text-fazenda hover:text-fazenda-dark'
                }`}
              >
                Fora do Grupo ({totalForaGrupo})
              </button>
              <button
                type="button"
                onClick={() => setFiltroGrupo('dentro')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  filtroGrupo === 'dentro' ? 'bg-pasto text-white shadow-sm' : 'text-fazenda hover:text-fazenda-dark'
                }`}
              >
                No Grupo ({totalNoGrupo})
              </button>
            </div>
          </div>

          <div className="relative w-full lg:w-64">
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
                <th className="py-2.5 px-3">Bairro / Grupo</th>
                <th className="py-2.5 px-3 text-center">Status no Grupo</th>
                <th className="py-2.5 px-3 text-center">Selos</th>
                <th className="py-2.5 px-3 text-right">Total Gasto</th>
                <th className="py-2.5 px-3 text-right">Ações WhatsApp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-fazenda/5 text-fazenda-dark">
              {clientesFiltrados.map(cli => {
                const infoBairro = buscarInfoBairro(cli.bairro_preferido);
                const codigoGrupo = infoBairro?.grupo_codigo || '#VIP01';

                return (
                  <tr key={cli.id} className="hover:bg-creme-50 transition-colors">
                    <td className="py-3 px-3">
                      <span className="font-bold block">{cli.nome}</span>
                      <span className="text-[10px] text-fazenda-light">{cli.whatsapp}</span>
                    </td>

                    <td className="py-3 px-3">
                      <span className="font-semibold block">{cli.bairro_preferido}</span>
                      <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-fazenda-dark/10 text-fazenda-dark font-mono text-[10px] font-bold">
                        {codigoGrupo}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-center">
                      <button
                        type="button"
                        onClick={() => alternarStatusGrupoCliente(cli.id, codigoGrupo)}
                        title="Clique para marcar/desmarcar entrada confirmada no grupo"
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black transition-all ${
                          cli.entrou_grupo
                            ? 'bg-green-100 text-pasto-dark hover:bg-green-200'
                            : cli.convite_grupo_enviado
                              ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {cli.entrou_grupo ? (
                          <>
                            <UserCheck className="w-3 h-3" />
                            <span>No Grupo</span>
                          </>
                        ) : cli.convite_grupo_enviado ? (
                          <>
                            <Clock className="w-3 h-3" />
                            <span>Convite Enviado</span>
                          </>
                        ) : (
                          <span>Fora do Grupo</span>
                        )}
                      </button>
                    </td>

                    <td className="py-3 px-3 text-center">
                      <span className="px-2.5 py-0.5 rounded-full font-black text-[11px] bg-amber-100 text-fazenda-dark">
                        🧀 {cli.selos_fidelidade}/{fidelidadeConfig.meta_compras}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-right font-black font-editorial">
                      R$ {cli.total_gasto.toFixed(2)}
                    </td>

                    <td className="py-3 px-3 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        {!cli.entrou_grupo && (
                          <button
                            type="button"
                            onClick={() => enviarConviteGrupoWhatsApp(cli)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-pasto hover:bg-pasto-dark text-white text-[11px] font-extrabold shadow-sm transition-all active:scale-95"
                            title={`Enviar convite do grupo ${codigoGrupo} no WhatsApp`}
                          >
                            <Send className="w-3 h-3" />
                            <span>Convidar {codigoGrupo}</span>
                          </button>
                        )}

                        <a
                          href={`https://wa.me/${cli.whatsapp.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-xl bg-creme-100 hover:bg-amber-100 text-fazenda-dark text-[11px] font-bold transition-colors"
                          title="Abrir conversa direta no WhatsApp"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-pasto" />
                          <span className="hidden sm:inline">Chat</span>
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
