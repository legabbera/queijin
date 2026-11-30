# 🧀 Queijin — Plataforma PWA de Reserva por Bairro & Gestão Móvel

> Conectando produtores de queijos artesanais da Serra da Canastra e Mantiqueira diretamente aos moradores de bairros através de reservas antecipadas e gestão de rotas itinerantes.

---

## 🚀 Tecnologias Utilizadas

* **Vite + React 18**: Aplicação ultra-rápida, SPA reativa com suporte completo a PWA;
* **Tailwind CSS**: Paleta de cores mineira exclusiva (*Creme Leite*, *Ouro Queijo*, *Marrom Fazenda* e *Verde Pasto*);
* **Tipografia Editorial**: *Fraunces* (títulos nobres de alta gastronomia) + *Plus Jakarta Sans* (leitura limpa e moderna);
* **Lucide React**: Ícones leves e minimalistas para e-commerce, KPIs e navegação;
* **HTML5 Canvas 2D + QRCode**: Estúdio gerador de cartazes promocionais para WhatsApp com QR Code em tempo real;
* **Canvas Confetti**: Feedback visual comemorativo para selos de fidelidade e cupom de aniversário;
* **PWA Nativo**: `manifest.json`, Service Worker offline e *Bottom Tab Bar* mobile-first.

---

## 📱 Módulos da Aplicação

### 1. Experiência do Cliente
* **Home (Landing Page):** Ticker em tempo real da próxima parada da van no bairro, fluxo explicativo em 3 passos, vitrine de mais vendidos e selos de autenticidade;
* **Loja & Reserva:** Seletor obrigatório de Bairro/Data, modalidade (Retirada na Van ou Delivery no Bairro com taxa), catálogo com busca e filtros por classe;
* **Bairros & Paradas:** Calendário semanal de paradas (Tijuca, Copacabana, Leblon, Barra e Botafogo) com ponto de referência, horários e link direto para reserva;
* **Cartão Fidelidade:** Passaporte de selos digitais interativo (10 compras = 1 queijo grátis) + Cupom automático de aniversário (`QUEIJINIVER15` - 15% OFF);
* **Sacola / Carrinho Lateral:** Fechamento de pedido com mensagem formatada automaticamente e disparo direto para o WhatsApp oficial.

### 2. Painel de Gestão (Backoffice do Dono)
* **Dashboard & KPIs:** Faturamento de reservas, unidades vendidas por classe (Queijos, Manteigas, Doces), compradores únicos, taxa de recorrência (72%) e proporção Retirada vs Delivery (com filtros: Hoje, Semana, Mês, Ano);
* **Controle de Produtos & Validade:** Monitoramento de estoque por lote e data de validade com **alerta visual automático para itens com vencimento ≤ 7 dias** e disparo de promoção relâmpago;
* **CRM & Aniversários:** Tabela de clientes, histórico de compras, lista de aniversariantes do mês com botão de 1 clique para WhatsApp e configuração flexível da meta de selos;
* **Estúdio MCP Canvas:** Gerador de cartões promocionais com personalização de slogan, cores, combo, telefone e QR Code dinâmico com exportação em PNG (1080x1350);
* **Gestão de Rotas:** Cadastro e edição de paradas nos bairros, horários e taxas de delivery.

---

## 💾 Modelagem de Dados Sugerida (Supabase / PostgreSQL)

```sql
-- Tabela de Bairros e Rotas da Unidade Móvel
CREATE TABLE bairro_paradas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bairro VARCHAR(100) NOT NULL,
  data_parada DATE NOT NULL,
  horario_inicio TIME NOT NULL,
  horario_fim TIME NOT NULL,
  ponto_referencia TEXT NOT NULL,
  taxa_delivery NUMERIC(10,2) DEFAULT 6.00,
  ativo BOOLEAN DEFAULT TRUE
);

-- Tabela de Produtos e Lotes (Validade e Classe)
CREATE TABLE produtos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(120) NOT NULL,
  classe VARCHAR(50) NOT NULL, -- 'Queijos', 'Manteigas', 'Laticinios & Doces'
  peso_label VARCHAR(30),
  preco_tabela NUMERIC(10,2) NOT NULL,
  estoque_atual INT NOT NULL DEFAULT 0,
  qtd_vendida INT NOT NULL DEFAULT 0,
  data_validade DATE NOT NULL
);

-- Tabela de Clientes (CRM + Fidelidade)
CREATE TABLE clientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(120) NOT NULL,
  whatsapp VARCHAR(20) UNIQUE NOT NULL,
  bairro_preferido VARCHAR(100),
  data_nascimento DATE,
  selos_fidelidade INT DEFAULT 0,
  total_gasto NUMERIC(10,2) DEFAULT 0.00
);

-- Tabela de Reservas / Pedidos
CREATE TABLE reservas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cliente_id UUID REFERENCES clientes(id),
  parada_id UUID REFERENCES bairro_paradas(id),
  modalidade VARCHAR(20) CHECK (modalidade IN ('retirada', 'delivery')),
  valor_total NUMERIC(10,2) NOT NULL,
  status VARCHAR(30) DEFAULT 'confirmada',
  criado_em TIMESTAMP DEFAULT NOW()
);
```

---

## 🛠️ Como Executar o Projeto

```bash
# 1. Entrar na pasta do projeto
cd "c:\Users\Pc\Documents\appweb\queijin"

# 2. Instalar as dependências
npm install

# 3. Rodar em ambiente de desenvolvimento
npm run dev

# 4. Gerar build de produção
npm run build
```

---

Desenvolvido com carinho para a valorização dos queijos artesanais brasileiros. 🧀
