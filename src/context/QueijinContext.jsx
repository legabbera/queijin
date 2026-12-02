import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  BAIRROS_INICIAIS, 
  PRODUTOS_INICIAIS, 
  CLIENTES_INICIAIS, 
  RESERVAS_INICIAIS, 
  FIDELIDADE_CONFIG_PADRAO,
  PAGAMENTOS_CONFIG_INICIAL
} from '../data/mockData';

const QueijinContext = createContext(null);

export function QueijinProvider({ children }) {
  // Modo de Demonstração: 'cliente' ou 'gestao'
  const [modoVisao, setModoVisao] = useState('cliente');
  
  // Navegação do Cliente: 'home', 'loja', 'calendario', 'beneficios', 'fidelidade'
  // Navegação da Gestão: 'dashboard', 'produtos', 'crm', 'canvas', 'rotas'
  const [abaAtiva, setAbaAtiva] = useState('home');

  // Estado da Reserva do Cliente
  const [bairros, setBairros] = useState(BAIRROS_INICIAIS);
  const [bairroId, setBairroId] = useState('bairro-1'); // Tijuca padrão
  const [modalidade, setModalidade] = useState('retirada'); // 'retirada' ou 'delivery'
  const [enderecoDelivery, setEnderecoDelivery] = useState('');
  const [formaPagamento, setFormaPagamento] = useState('pix'); // 'pix' | 'credito' | 'debito' | 'dinheiro'
  const [trocoPara, setTrocoPara] = useState('');

  // Configuração de Pagamentos, Maquininhas, Taxas, Pix e Cash
  const [pagamentosConfig, setPagamentosConfig] = useState(PAGAMENTOS_CONFIG_INICIAL);
  
  // Catálogo de Produtos e Lotes
  const [produtos, setProdutos] = useState(PRODUTOS_INICIAIS);
  
  // Clientes CRM e Fidelidade
  const [clientes, setClientes] = useState(CLIENTES_INICIAIS);
  const [fidelidadeConfig, setFidelidadeConfig] = useState(FIDELIDADE_CONFIG_PADRAO);
  
  // Reservas e Histórico
  const [reservas, setReservas] = useState(RESERVAS_INICIAIS);
  
  // Carrinho de Compras
  const [carrinho, setCarrinho] = useState([
    { produto: PRODUTOS_INICIAIS[0], qtd: 1 }, // Começa com um queijo Canastra pré-selecionado para encantar
  ]);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);

  // Cliente Ativo na Demonstração (Ana Clara Souza)
  const [clienteAtual, setClienteAtual] = useState(CLIENTES_INICIAIS[0]);

  // Bairro Selecionado Objeto
  const bairroSelecionado = bairros.find(b => b.id === bairroId) || bairros[0];

  // Alternar modo de visão
  const alternarModoVisao = (novoModo) => {
    setModoVisao(novoModo);
    if (novoModo === 'gestao') {
      setAbaAtiva('dashboard');
    } else {
      setAbaAtiva('home');
    }
  };

  // Funções do Carrinho
  const adicionarAoCarrinho = (produto, qtd = 1) => {
    setCarrinho(prev => {
      const index = prev.findIndex(item => item.produto.id === produto.id);
      if (index > -1) {
        const novo = [...prev];
        novo[index].qtd += qtd;
        return novo;
      }
      return [...prev, { produto, qtd }];
    });
    setCarrinhoAberto(true);
  };

  const removerDoCarrinho = (produtoId) => {
    setCarrinho(prev => prev.filter(item => item.produto.id !== produtoId));
  };

  const atualizarQtdCarrinho = (produtoId, delta) => {
    setCarrinho(prev => prev.map(item => {
      if (item.produto.id === produtoId) {
        const novaQtd = Math.max(1, item.qtd + delta);
        return { ...item, qtd: novaQtd };
      }
      return item;
    }));
  };

  const limparCarrinho = () => setCarrinho([]);

  // Cálculos do Carrinho
  const subtotal = carrinho.reduce((acc, item) => acc + (item.produto.preco_tabela * item.qtd), 0);
  const taxaEntrega = modalidade === 'delivery' ? (bairroSelecionado?.taxa_delivery || 6.00) : 0.00;
  
  // Desconto de Aniversário se aplicável
  const descontoAniversario = clienteAtual?.aniversariante_mes ? (subtotal * (fidelidadeConfig.cupom_aniversario_porcentagem / 100)) : 0;
  const totalGeral = Math.max(0, subtotal + taxaEntrega - descontoAniversario);
  const totalItens = carrinho.reduce((acc, item) => acc + item.qtd, 0);

  // Simular adição de selo de fidelidade para Ana
  const simularNovaCompraFidelidade = () => {
    setClienteAtual(prev => {
      const novosSelos = prev.selos_fidelidade >= fidelidadeConfig.meta_compras ? 1 : prev.selos_fidelidade + 1;
      const premio = novosSelos >= fidelidadeConfig.meta_compras;
      return {
        ...prev,
        selos_fidelidade: novosSelos,
        total_compras: prev.total_compras + 1,
        total_gasto: prev.total_gasto + 78.00,
        premio_pendente: premio
      };
    });
  };

  // Fechar Pedido via WhatsApp
  const finalizarPedidoWhatsApp = (dadosCliente = {}) => {
    const nome = dadosCliente.nome || clienteAtual.nome;
    const whats = dadosCliente.whatsapp || clienteAtual.whatsapp;
    const endereco = modalidade === 'delivery' ? (dadosCliente.endereco || enderecoDelivery || 'A informar no chat') : 'Retirada no ponto da van';
    const metodoEscolhido = dadosCliente.formaPagamento || formaPagamento || 'pix';
    const trocoInformado = dadosCliente.trocoPara !== undefined ? dadosCliente.trocoPara : trocoPara;

    const labelsPagamento = {
      pix: '⚡ Pix Instantâneo',
      credito: '💳 Cartão de Crédito (Maquininha)',
      debito: '💳 Cartão de Débito (Maquininha)',
      dinheiro: trocoInformado ? `💵 Dinheiro / Cash (Troco para R$ ${trocoInformado})` : '💵 Dinheiro / Cash (Sem troco)'
    };

    const tagGrupo = bairroSelecionado.grupo_codigo ? ` (${bairroSelecionado.grupo_codigo})` : '';

    let msg = `🧀 *NOVA RESERVA QUEIJIN — LATICÍNIOS ARTESANAIS* 🧀\n\n`;
    msg += `👤 *Cliente:* ${nome}\n`;
    msg += `📱 *WhatsApp:* ${whats}\n`;
    msg += `📍 *Bairro da Parada:* ${bairroSelecionado.bairro}${tagGrupo} — ${bairroSelecionado.dia_semana}\n`;
    msg += `🚚 *Modalidade:* ${modalidade === 'delivery' ? '🛵 Delivery no Bairro (+R$ ' + taxaEntrega.toFixed(2) + ')' : '🏪 Retirada no Ponto da Unidade Móvel'}\n`;
    msg += `💰 *Forma de Pagamento:* ${labelsPagamento[metodoEscolhido] || metodoEscolhido}\n`;
    if (modalidade === 'delivery') {
      msg += `🏠 *Endereço:* ${endereco}\n`;
    } else {
      msg += `📍 *Ponto de Retirada:* ${bairroSelecionado.ponto_referencia} (${bairroSelecionado.horario_inicio} às ${bairroSelecionado.horario_fim})\n`;
    }
    msg += `\n📦 *ITENS DA RESERVA:*\n`;

    carrinho.forEach(item => {
      msg += `• ${item.qtd}x ${item.produto.nome} (${item.produto.peso_label}) — R$ ${(item.produto.preco_tabela * item.qtd).toFixed(2)}\n`;
    });

    msg += `\n💰 *Subtotal:* R$ ${subtotal.toFixed(2)}\n`;
    if (taxaEntrega > 0) {
      msg += `🛵 *Taxa de Entrega:* R$ ${taxaEntrega.toFixed(2)}\n`;
    }
    if (descontoAniversario > 0) {
      msg += `🎂 *Desconto de Aniversariante (${fidelidadeConfig.cupom_aniversario_porcentagem}%):* -R$ ${descontoAniversario.toFixed(2)}\n`;
    }
    msg += `✨ *TOTAL A PAGAR:* R$ ${totalGeral.toFixed(2)}\n\n`;
    msg += `🎯 *Cartão Fidelidade:* ${clienteAtual.selos_fidelidade}/${fidelidadeConfig.meta_compras} selos acumulados!\n\n`;
    msg += `_Por favor, confirme a disponibilidade do lote para a parada em ${bairroSelecionado.bairro}! Obrigado!_`;

    const url = `https://wa.me/${fidelidadeConfig.whatsapp_atendimento}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');

    // Registrar no histórico de reservas
    const novaReserva = {
      id: `res-${Date.now()}`,
      cliente_nome: nome,
      cliente_whatsapp: whats,
      bairro: bairroSelecionado.bairro,
      grupo_codigo: bairroSelecionado.grupo_codigo || null,
      modalidade,
      forma_pagamento: metodoEscolhido,
      troco_para: metodoEscolhido === 'dinheiro' ? trocoInformado : null,
      itens: carrinho.map(c => ({ id: c.produto.id, nome: c.produto.nome, qtd: c.qtd, preco: c.produto.preco_tabela })),
      subtotal,
      taxa_entrega: taxaEntrega,
      valor_total: totalGeral,
      status: 'confirmada',
      data_criacao: new Date().toISOString().split('T')[0],
      periodo: 'hoje'
    };

    setReservas(prev => [novaReserva, ...prev]);

    // Registrar ou atualizar cliente automaticamente no CRM com o bairro escolhido
    const whatsLimpo = whats.replace(/\D/g, '');
    setClientes(prev => {
      const existente = prev.find(c => c.whatsapp.replace(/\D/g, '') === whatsLimpo);
      if (existente) {
        return prev.map(c =>
          c.id === existente.id
            ? {
                ...c,
                bairro_preferido: bairroSelecionado.bairro,
                total_gasto: c.total_gasto + totalGeral,
                total_compras: c.total_compras + 1,
                ultima_compra: new Date().toISOString().split('T')[0]
              }
            : c
        );
      }
      return [
        {
          id: `cli-${Date.now()}`,
          nome,
          whatsapp: whats,
          bairro_preferido: bairroSelecionado.bairro,
          grupo_codigo_atual: null,
          entrou_grupo: false,
          convite_grupo_enviado: false,
          data_nascimento: '1990-01-01',
          selos_fidelidade: 1,
          total_gasto: totalGeral,
          total_compras: 1,
          ultima_compra: new Date().toISOString().split('T')[0],
          aniversariante_mes: false
        },
        ...prev
      ];
    });
  };

  // CRM — Controle de Grupos por Bairro (#bairro001) — Fase 1 (R$ 0) & Gancho para Evolution API (Fase 2)
  const marcarConviteGrupoEnviado = (clienteId) => {
    setClientes(prev => prev.map(c =>
      c.id === clienteId ? { ...c, convite_grupo_enviado: true } : c
    ));
  };

  const alternarStatusGrupoCliente = (clienteId, grupoCodigo) => {
    setClientes(prev => prev.map(c => {
      if (c.id !== clienteId) return c;
      const novoStatus = !c.entrou_grupo;
      return {
        ...c,
        entrou_grupo: novoStatus,
        grupo_codigo_atual: novoStatus ? (grupoCodigo || c.grupo_codigo_atual) : null,
        convite_grupo_enviado: novoStatus ? true : c.convite_grupo_enviado
      };
    }));
  };

  const registrarEntradaGrupoClienteAtual = (grupoCodigo) => {
    setClienteAtual(prev => ({
      ...prev,
      entrou_grupo: true,
      grupo_codigo_atual: grupoCodigo || prev.grupo_codigo_atual,
      convite_grupo_enviado: true
    }));
    setClientes(prev => prev.map(c =>
      c.id === clienteAtual.id
        ? { ...c, entrou_grupo: true, grupo_codigo_atual: grupoCodigo || c.grupo_codigo_atual, convite_grupo_enviado: true }
        : c
    ));
  };

  // Funções da Gestão (Backoffice)
  const salvarProduto = (produtoData) => {
    if (produtoData.id) {
      setProdutos(prev => prev.map(p => p.id === produtoData.id ? { ...p, ...produtoData } : p));
    } else {
      const novoProduto = {
        ...produtoData,
        id: `prod-${Date.now()}`,
        qtd_vendida: 0
      };
      setProdutos(prev => [novoProduto, ...prev]);
    }
  };

  const excluirProduto = (id) => {
    setProdutos(prev => prev.filter(p => p.id !== id));
  };

  const atualizarMetaFidelidade = (novaMeta) => {
    setFidelidadeConfig(prev => ({ ...prev, meta_compras: Number(novaMeta) }));
  };

  // Funções de Pagamentos, Maquininhas, Taxas, Pix e Cash (estilo Ao Ponto)
  const atualizarPixConfig = (dadosPix) => {
    setPagamentosConfig(prev => ({
      ...prev,
      pix: { ...prev.pix, ...dadosPix }
    }));
  };

  const atualizarTaxasPagamento = (novasTaxas) => {
    setPagamentosConfig(prev => ({
      ...prev,
      taxas: {
        dinheiro: Number(novasTaxas.dinheiro) || 0,
        pix: Number(novasTaxas.pix) || 0,
        debito: Number(novasTaxas.debito) || 0,
        credito: Number(novasTaxas.credito) || 0
      }
    }));
  };

  const salvarMaquininha = (maqData) => {
    const payload = {
      ...maqData,
      taxa_debito: Number(maqData.taxa_debito) || 0,
      taxa_credito: Number(maqData.taxa_credito) || 0
    };
    setPagamentosConfig(prev => {
      if (maqData.id) {
        return {
          ...prev,
          maquininhas: prev.maquininhas.map(m => m.id === maqData.id ? { ...m, ...payload } : m)
        };
      }
      return {
        ...prev,
        maquininhas: [
          { ...payload, id: `maq-${Date.now()}`, ativa: true },
          ...prev.maquininhas
        ]
      };
    });
  };

  const excluirMaquininha = (id) => {
    setPagamentosConfig(prev => ({
      ...prev,
      maquininhas: prev.maquininhas.filter(m => m.id !== id)
    }));
  };

  const alternarMaquininhaAtiva = (id) => {
    setPagamentosConfig(prev => ({
      ...prev,
      maquininhas: prev.maquininhas.map(m => m.id === id ? { ...m, ativa: !m.ativa } : m)
    }));
  };

  const adicionarEntradaCash = ({ descricao, valor }) => {
    const agora = new Date();
    const nova = {
      id: `cash-${Date.now()}`,
      descricao: descricao || 'Reforço de caixa / troco em dinheiro',
      valor: Number(valor) || 0,
      data: agora.toISOString().split('T')[0],
      hora: agora.toTimeString().slice(0, 5)
    };
    setPagamentosConfig(prev => ({
      ...prev,
      entradas_cash: [nova, ...(prev.entradas_cash || [])]
    }));
  };

  const excluirEntradaCash = (id) => {
    setPagamentosConfig(prev => ({
      ...prev,
      entradas_cash: (prev.entradas_cash || []).filter(c => c.id !== id)
    }));
  };

  const calcularTaxaPagamento = (valor, metodo = 'dinheiro') => {
    const v = Number(valor) || 0;
    const m = (metodo || 'dinheiro').toLowerCase();
    const taxaPct = Number(pagamentosConfig.taxas?.[m]) || 0;
    const valorTaxa = v * (taxaPct / 100);
    return {
      taxaPct,
      valorTaxa,
      valorLiquido: v - valorTaxa
    };
  };

  return (
    <QueijinContext.Provider value={{
      modoVisao,
      alternarModoVisao,
      abaAtiva,
      setAbaAtiva,
      bairros,
      setBairros,
      bairroId,
      setBairroId,
      bairroSelecionado,
      modalidade,
      setModalidade,
      enderecoDelivery,
      setEnderecoDelivery,
      formaPagamento,
      setFormaPagamento,
      trocoPara,
      setTrocoPara,
      pagamentosConfig,
      atualizarPixConfig,
      atualizarTaxasPagamento,
      salvarMaquininha,
      excluirMaquininha,
      alternarMaquininhaAtiva,
      adicionarEntradaCash,
      excluirEntradaCash,
      calcularTaxaPagamento,
      produtos,
      salvarProduto,
      excluirProduto,
      clientes,
      clienteAtual,
      fidelidadeConfig,
      atualizarMetaFidelidade,
      reservas,
      carrinho,
      carrinhoAberto,
      setCarrinhoAberto,
      adicionarAoCarrinho,
      removerDoCarrinho,
      atualizarQtdCarrinho,
      limparCarrinho,
      subtotal,
      taxaEntrega,
      descontoAniversario,
      totalGeral,
      totalItens,
      simularNovaCompraFidelidade,
      finalizarPedidoWhatsApp,
      marcarConviteGrupoEnviado,
      alternarStatusGrupoCliente,
      registrarEntradaGrupoClienteAtual
    }}>
      {children}
    </QueijinContext.Provider>
  );
}

export function useQueijin() {
  const context = useContext(QueijinContext);
  if (!context) {
    throw new Error('useQueijin deve ser usado dentro de um QueijinProvider');
  }
  return context;
}
