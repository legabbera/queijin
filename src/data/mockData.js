// Dados Iniciais e Estrutura de Mock para o Queijin (Compatível com Modelo Supabase)

// Data base do sistema para cálculos de validade e KPIs
const HOJE = new Date();
const formatDataOffset = (dias) => {
  const d = new Date(HOJE);
  d.setDate(d.getDate() + dias);
  return d.toISOString().split('T')[0];
};

export const BAIRROS_INICIAIS = [
  {
    id: 'bairro-1',
    bairro: 'Tijuca',
    grupo_codigo: '#TIJ01',
    grupo_whatsapp_link: 'https://chat.whatsapp.com/QueijinGrupoTIJ01',
    dia_semana: 'Quarta-feira',
    data_parada: formatDataOffset(0), // Hoje
    horario_inicio: '08:00',
    horario_fim: '13:00',
    ponto_referencia: 'Praça Saens Peña (Em frente ao metrô saída General Roca)',
    taxa_delivery: 6.00,
    status: 'hoje',
    ativo: true,
  },
  {
    id: 'bairro-2',
    bairro: 'Copacabana',
    grupo_codigo: '#COP01',
    grupo_whatsapp_link: 'https://chat.whatsapp.com/QueijinGrupoCOP01',
    dia_semana: 'Quinta-feira',
    data_parada: formatDataOffset(1), // Amanhã
    horario_inicio: '08:30',
    horario_fim: '13:30',
    ponto_referencia: 'Praça do Lido (Posto 2 - perto da Av. Atlântica)',
    taxa_delivery: 7.00,
    status: 'proximo',
    ativo: true,
  },
  {
    id: 'bairro-3',
    bairro: 'Leblon',
    grupo_codigo: '#LEB01',
    grupo_whatsapp_link: 'https://chat.whatsapp.com/QueijinGrupoLEB01',
    dia_semana: 'Sexta-feira',
    data_parada: formatDataOffset(2),
    horario_inicio: '08:00',
    horario_fim: '12:30',
    ponto_referencia: 'Praça Antero de Quental (Saída Av. Bartolomeu Mitre)',
    taxa_delivery: 8.00,
    status: 'agenda',
    ativo: true,
  },
  {
    id: 'bairro-4',
    bairro: 'Barra da Tijuca',
    grupo_codigo: '#BAR01',
    grupo_whatsapp_link: 'https://chat.whatsapp.com/QueijinGrupoBAR01',
    dia_semana: 'Sábado',
    data_parada: formatDataOffset(3),
    horario_inicio: '07:30',
    horario_fim: '14:00',
    ponto_referencia: 'Praça do Ó (Próximo à Av. Olegário Maciel)',
    taxa_delivery: 9.00,
    status: 'agenda',
    ativo: true,
  },
  {
    id: 'bairro-5',
    bairro: 'Botafogo',
    grupo_codigo: '#BOT01',
    grupo_whatsapp_link: 'https://chat.whatsapp.com/QueijinGrupoBOT01',
    dia_semana: 'Domingo',
    data_parada: formatDataOffset(4),
    horario_inicio: '08:00',
    horario_fim: '13:00',
    ponto_referencia: 'Rua Nelson Mandela (Polo Gastronômico)',
    taxa_delivery: 6.50,
    status: 'agenda',
    ativo: true,
  }
];

export const PRODUTOS_INICIAIS = [
  {
    id: 'prod-1',
    nome: 'Queijo Canastra Tradicional Curado',
    classe: 'Queijos',
    peso_label: 'Peça ~1kg',
    preco_tabela: 78.00,
    estoque_atual: 18,
    qtd_vendida: 64,
    lote: 'L-CAN-2026-09',
    data_validade: formatDataOffset(45),
    descricao: 'Produzido na Serra da Canastra com leite cru e mofo branco natural. Casca amarelada, interior macio e sabor marcante amanteigado.',
    imagem: '🧀',
    destaque: true,
    harmonizacao: 'Café coado de Minas, goiabada cascão ou vinho tinto seco.'
  },
  {
    id: 'prod-2',
    nome: 'Queijo Meia Cura da Mantiqueira',
    classe: 'Queijos',
    peso_label: 'Peça ~650g',
    preco_tabela: 48.00,
    estoque_atual: 12,
    qtd_vendida: 82,
    lote: 'L-MANT-104',
    data_validade: formatDataOffset(30),
    descricao: '21 dias de maturação. Acidez leve, derretimento cremoso excepcional na chapa ou no pão de queijo.',
    imagem: '🧀',
    destaque: true,
    harmonizacao: 'Pão de queijo quentinho, mel silvestre e geleia de pimenta.'
  },
  {
    id: 'prod-3',
    nome: 'Queijo Canastra Real Reserva Especial',
    classe: 'Queijos',
    peso_label: 'Peça ~1.1kg',
    preco_tabela: 96.00,
    estoque_atual: 6,
    qtd_vendida: 31,
    lote: 'L-ESP-77',
    data_validade: formatDataOffset(5), // ALERTA <= 7 DIAS
    descricao: 'Edição limitada curada por 60 dias em tábuas de cedro. Cristalização suave com notas picantes no final.',
    imagem: '🥇',
    destaque: true,
    alerta_validade: true,
    harmonizacao: 'Cervejas artesanais IPA, nozes e geleia de figo.'
  },
  {
    id: 'prod-4',
    nome: 'Manteiga de Garrafa do Serro',
    classe: 'Manteigas',
    peso_label: 'Garrafa 500ml',
    preco_tabela: 36.00,
    estoque_atual: 14,
    qtd_vendida: 55,
    lote: 'L-MANTG-22',
    data_validade: formatDataOffset(60),
    descricao: 'Clarificada lentamente em tacho de cobre no Serro. Aroma tostado característico e sabor inconfundível.',
    imagem: '🧈',
    destaque: false,
    harmonizacao: 'Finalização de aipim cozido, carnes grelhadas e tapioca.'
  },
  {
    id: 'prod-5',
    nome: 'Manteiga da Fazenda com Sal de Flor',
    classe: 'Manteigas',
    peso_label: 'Pote 250g',
    preco_tabela: 26.00,
    estoque_atual: 9,
    qtd_vendida: 47,
    lote: 'L-MANTP-18',
    data_validade: formatDataOffset(4), // ALERTA <= 7 DIAS
    descricao: 'Batida com creme de leite fresco de vacas Jersey criadas a pasto. Pura cremosidade com textura aveludada.',
    imagem: '🧈',
    destaque: true,
    alerta_validade: true,
    harmonizacao: 'Pão de fermentação natural cascudo e torradinhas.'
  },
  {
    id: 'prod-6',
    nome: 'Requeijão Moreno de Corte da Canastra',
    classe: 'Laticinios & Doces',
    peso_label: 'Barra 500g',
    preco_tabela: 39.00,
    estoque_atual: 15,
    qtd_vendida: 38,
    lote: 'L-REQ-44',
    data_validade: formatDataOffset(20),
    descricao: 'Requeijão com aquela casquinha dourada crocante do fundo do tacho. Corta em fatias e derrete no calor.',
    imagem: '🍯',
    destaque: false,
    harmonizacao: 'Aquecido na frigideira com canela ou fatiado no café.'
  },
  {
    id: 'prod-7',
    nome: 'Doce de Leite Viçosa Puro Artesanal',
    classe: 'Laticinios & Doces',
    peso_label: 'Pote 400g',
    preco_tabela: 32.00,
    estoque_atual: 22,
    qtd_vendida: 95,
    lote: 'L-VIC-89',
    data_validade: formatDataOffset(90),
    descricao: 'Eleito repetidas vezes o melhor do Brasil. Textura sedosa sem adição de amido, receita tradicional de Minas.',
    imagem: '🍮',
    destaque: true,
    harmonizacao: 'Casamento perfeito com uma fatia grossa de Queijo Canastra.'
  },
  {
    id: 'prod-8',
    nome: 'Goiabada Cascão da Ponte Nova na Palha',
    classe: 'Laticinios & Doces',
    peso_label: 'Barra 500g',
    preco_tabela: 24.00,
    estoque_atual: 19,
    qtd_vendida: 60,
    lote: 'L-GOI-12',
    data_validade: formatDataOffset(120),
    descricao: 'Feita no tacho de cobre com pedaços rústicos da casca de goiaba vermelha, embrulhada na palha de milho.',
    imagem: '🍓',
    destaque: false,
    harmonizacao: 'Romeu & Julieta clássico com Queijo Meia Cura.'
  }
];

export const CLIENTES_INICIAIS = [
  {
    id: 'cli-1',
    nome: 'Ana Clara Souza',
    whatsapp: '(21) 98888-7711',
    bairro_preferido: 'Tijuca',
    grupo_codigo_atual: '#TIJ01',
    entrou_grupo: true,
    convite_grupo_enviado: true,
    data_nascimento: `${HOJE.getFullYear()}-${String(HOJE.getMonth() + 1).padStart(2, '0')}-18`, // Aniversariante do Mês!
    selos_fidelidade: 7,
    total_gasto: 524.00,
    total_compras: 7,
    ultima_compra: '2026-11-20',
    aniversariante_mes: true,
  },
  {
    id: 'cli-2',
    nome: 'Carlos Eduardo Lima',
    whatsapp: '(21) 99123-4567',
    bairro_preferido: 'Copacabana',
    grupo_codigo_atual: null,
    entrou_grupo: false,
    convite_grupo_enviado: false,
    data_nascimento: '1984-06-12',
    selos_fidelidade: 4,
    total_gasto: 310.00,
    total_compras: 4,
    ultima_compra: '2026-11-24',
    aniversariante_mes: false,
  },
  {
    id: 'cli-3',
    nome: 'Mariana Silveira',
    whatsapp: '(21) 97654-3210',
    bairro_preferido: 'Leblon',
    grupo_codigo_atual: '#LEB01',
    entrou_grupo: true,
    convite_grupo_enviado: true,
    data_nascimento: '1992-03-29',
    selos_fidelidade: 9,
    total_gasto: 890.00,
    total_compras: 9,
    ultima_compra: '2026-11-28',
    aniversariante_mes: false,
  },
  {
    id: 'cli-4',
    nome: 'Rodrigo Fontes',
    whatsapp: '(21) 98111-2233',
    bairro_preferido: 'Barra da Tijuca',
    grupo_codigo_atual: null,
    entrou_grupo: false,
    convite_grupo_enviado: false,
    data_nascimento: `${HOJE.getFullYear()}-${String(HOJE.getMonth() + 1).padStart(2, '0')}-05`, // Aniversariante do Mês!
    selos_fidelidade: 10,
    total_gasto: 1140.00,
    total_compras: 10,
    ultima_compra: '2026-11-27',
    aniversariante_mes: true,
    premio_pendente: true,
  },
  {
    id: 'cli-5',
    nome: 'Camila Meireles',
    whatsapp: '(21) 98333-9988',
    bairro_preferido: 'Botafogo',
    grupo_codigo_atual: null,
    entrou_grupo: false,
    convite_grupo_enviado: true,
    data_nascimento: '1997-12-04',
    selos_fidelidade: 2,
    total_gasto: 154.00,
    total_compras: 2,
    ultima_compra: '2026-11-15',
    aniversariante_mes: false,
  }
];

export const RESERVAS_INICIAIS = [
  {
    id: 'res-101',
    cliente_nome: 'Ana Clara Souza',
    cliente_whatsapp: '(21) 98888-7711',
    bairro: 'Tijuca',
    modalidade: 'retirada', // 'retirada' ou 'delivery'
    forma_pagamento: 'pix',
    itens: [
      { id: 'prod-1', nome: 'Queijo Canastra Tradicional Curado', qtd: 1, preco: 78.00 },
      { id: 'prod-7', nome: 'Doce de Leite Viçosa Puro Artesanal', qtd: 1, preco: 32.00 }
    ],
    subtotal: 110.00,
    taxa_entrega: 0.00,
    valor_total: 110.00,
    status: 'confirmada',
    data_criacao: formatDataOffset(0),
    periodo: 'hoje'
  },
  {
    id: 'res-102',
    cliente_nome: 'Marcos Vinicius',
    cliente_whatsapp: '(21) 99876-1122',
    bairro: 'Tijuca',
    modalidade: 'delivery',
    forma_pagamento: 'credito',
    itens: [
      { id: 'prod-2', nome: 'Queijo Meia Cura da Mantiqueira', qtd: 2, preco: 48.00 },
      { id: 'prod-4', nome: 'Manteiga de Garrafa do Serro', qtd: 1, preco: 36.00 }
    ],
    subtotal: 132.00,
    taxa_entrega: 6.00,
    valor_total: 138.00,
    status: 'confirmada',
    data_criacao: formatDataOffset(0),
    periodo: 'hoje'
  },
  {
    id: 'res-103',
    cliente_nome: 'Mariana Silveira',
    cliente_whatsapp: '(21) 97654-3210',
    bairro: 'Leblon',
    modalidade: 'retirada',
    forma_pagamento: 'debito',
    itens: [
      { id: 'prod-3', nome: 'Queijo Canastra Real Reserva Especial', qtd: 1, preco: 96.00 },
      { id: 'prod-5', nome: 'Manteiga da Fazenda com Sal de Flor', qtd: 1, preco: 26.00 }
    ],
    subtotal: 122.00,
    taxa_entrega: 0.00,
    valor_total: 122.00,
    status: 'confirmada',
    data_criacao: formatDataOffset(-2),
    periodo: 'semana'
  },
  {
    id: 'res-104',
    cliente_nome: 'Carlos Eduardo Lima',
    cliente_whatsapp: '(21) 99123-4567',
    bairro: 'Copacabana',
    modalidade: 'delivery',
    forma_pagamento: 'dinheiro',
    itens: [
      { id: 'prod-1', nome: 'Queijo Canastra Tradicional Curado', qtd: 1, preco: 78.00 }
    ],
    subtotal: 78.00,
    taxa_entrega: 7.00,
    valor_total: 85.00,
    status: 'confirmada',
    data_criacao: formatDataOffset(-4),
    periodo: 'semana'
  },
  {
    id: 'res-105',
    cliente_nome: 'Rodrigo Fontes',
    cliente_whatsapp: '(21) 98111-2233',
    bairro: 'Barra da Tijuca',
    modalidade: 'retirada',
    forma_pagamento: 'pix',
    itens: [
      { id: 'prod-1', nome: 'Queijo Canastra Tradicional Curado', qtd: 2, preco: 78.00 },
      { id: 'prod-6', nome: 'Requeijão Moreno de Corte da Canastra', qtd: 1, preco: 39.00 }
    ],
    subtotal: 195.00,
    taxa_entrega: 0.00,
    valor_total: 195.00,
    status: 'confirmada',
    data_criacao: formatDataOffset(-12),
    periodo: 'mes'
  }
];

export const PAGAMENTOS_CONFIG_INICIAL = {
  pix: {
    ativo: true,
    tipo_chave: 'telefone',
    chave: '+5521974436415',
    recebedor: 'QUEIJIN LATICINIOS ARTESANAIS',
    cidade: 'RIO DE JANEIRO',
    banco: 'Nubank / Banco Inter',
    taxa_percentual: 0.00
  },
  taxas: {
    dinheiro: 0.00,
    pix: 0.00,
    debito: 1.49,
    credito: 3.19
  },
  maquininhas: [
    {
      id: 'maq-1',
      apelido: 'Maquininha Principal (Van 01)',
      provedor: 'Stone',
      modelo: 'Smart POS com Chip 4G',
      serial: 'STN-9482-QJ',
      unidade: 'Unidade Móvel Principal',
      taxa_debito: 1.49,
      taxa_credito: 3.19,
      aceita_pix_tela: true,
      ativa: true
    },
    {
      id: 'maq-2',
      apelido: 'Maquininha Delivery Local',
      provedor: 'Mercado Pago',
      modelo: 'Point Air / Chip + Wi-Fi',
      serial: 'MP-3301-DLV',
      unidade: 'Delivery nos Bairros',
      taxa_debito: 1.99,
      taxa_credito: 3.49,
      aceita_pix_tela: true,
      ativa: true
    }
  ],
  entradas_cash: [
    {
      id: 'cash-1',
      descricao: 'Fundo de troco inicial da Van (Rota do Dia)',
      valor: 150.00,
      data: formatDataOffset(0),
      hora: '07:15'
    }
  ]
};

export const FIDELIDADE_CONFIG_PADRAO = {
  meta_compras: 10,
  recompensa_descricao: 'Queijo Meia Cura 650g ou R$ 45,00 em produtos grátis',
  cupom_aniversario_porcentagem: 15,
  codigo_aniversario: 'QUEIJINIVER15',
  whatsapp_atendimento: '5521974436415'
};
