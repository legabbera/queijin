# Plano Estratégico — CRM Queijin + Automação de Grupos de WhatsApp por Bairro

> Status: **Planejado (Implementação Futura)**  
> Criado em: 30/11/2026  
> Objetivo: Organizar clientes por bairro em grupos de WhatsApp (`#bairro001`) e encaminhá-los automaticamente a partir do CRM do Queijin com segurança anti-ban e melhor custo-benefício.

---

## 1. Melhor Forma de Organizar os Grupos no WhatsApp

### Estrutura Recomendada: **Comunidade do WhatsApp** (100% Nativa e Gratuita)
Em vez de grupos soltos, criar uma **Comunidade Principal**:
* **Comunidade:** `🧀 Queijin — Clube dos Bairros`
* **Grupos internos (1 por bairro + controle de lote/lotação):**
  * `🧀 Queijin • Tijuca (#TIJ01)`
  * `🧀 Queijin • Copacabana (#COP01)`
  * `🧀 Queijin • Leblon (#LEB01)`
  * `🧀 Queijin • Barra da Tijuca (#BAR01)`
  * `🧀 Queijin • Botafogo (#BOT01)`
  * *(Quando um grupo chegar próximo do limite de 1.024 membros, cria-se `#TIJ02` e o CRM troca automaticamente o link ativo daquele bairro.)*

### Regras de Configuração dos Grupos
1. **Somente Administradores enviam mensagens** — garante silêncio, zero spam e baixíssima taxa de saída.
2. **Canal de Avisos da Comunidade:** Novidades gerais da fazenda, safra especial e feriados.
3. **Grupo do Bairro:** Somente avisos diretos de rota (véspera da parada, horário exato, promoções relâmpago de validade $\le 7$ dias e Cartão do Estúdio Canvas).

---

## 2. Qual a Melhor Forma de Encaminhar Clientes do CRM para o Grupo?

> **Alerta Anti-Ban:** Forçar a adição direta (*auto-add*) de números desconhecidos em grupos gera alto risco de bloqueio do número no WhatsApp e falha automaticamente quando o usuário restringe privacidade (*"Quem pode me adicionar a grupos: Meus contatos"*).

### Estratégia Recomendada: **Convite Inteligente Direcionado por Bairro (Opt-in)**
1. Cada rota/bairro no banco (`bairro_paradas`) armazena:
   - `grupo_codigo` (ex.: `#TIJ01`)
   - `grupo_whatsapp_link` (`https://chat.whatsapp.com/...`)
   - `grupo_capacidade_atual` / `grupo_limite`
2. No cadastro do cliente (`clientes`), o CRM armazena:
   - `bairro_preferido`
   - `grupo_codigo_atual`
   - `entrou_grupo` (`boolean`)
3. **Fluxo Automático:**
   - **No PWA (Custo R$ 0):** Após finalizar a reserva ou abrir o Cartão Fidelidade, aparece o convite instantâneo para o grupo do bairro escolhido (`Entrar no Grupo VIP da Tijuca #TIJ01`).
   - **No WhatsApp via CRM (Automático):** Assim que o cliente faz pedido ou entra no CRM, uma automação envia automaticamente no privado dele a mensagem de boas-vindas já com o link exato do grupo `#bairro001`.

---

## 3. API Oficial vs. API Não Oficial & Custos Estimados

| Característica | **Nativo no PWA (Sem API)** | **API Não Oficial (Evolution API / Z-API)** | **API Oficial (WhatsApp Cloud API - Meta)** |
| :--- | :--- | :--- | :--- |
| **Envio automático do link `#bairro001` no privado** | 1 clique manual | ✅ Sim (100% automático) | ✅ Sim (100% automático) |
| **Adicionar direto no grupo (Auto-Add)** | ❌ Não | ⚠️ Técnico possível, mas **alto risco de ban** | ❌ Não força entrada (usa convite/link) |
| **Postar Cartaz Canvas nos grupos automaticamente** | ❌ Manual | ✅ **Sim** (grande diferencial) | ❌ Não posta em grupos comuns |
| **Risco de bloqueio do número** | Zero | Médio/Alto (reduzível com boas práticas) | Praticamente Zero |
| **Custo Fixo Mensal** | **R$ 0** | **R$ 35–60/mês** (VPS própria + Evolution API open-source) ou **R$ 99–149/mês** (Z-API pronta) | **R$ 0** (direto na Meta Cloud API) |
| **Custo por Mensagem (Brasil)** | **R$ 0** | **R$ 0** (ilimitado no seu chip) | • **Atendimento (janela 24h aberta pelo cliente):** **R$ 0 (Grátis)**<br>• **Utilidade (confirmação/aviso):** ~R$ 0,04–0,05/msg (US\$ 0,0068)<br>• **Marketing (promoção ativa):** ~R$ 0,35–0,40/msg (US\$ 0,0625) |

### Sacada de Ouro de Custo na API Oficial
Como o cliente do Queijin já inicia a conversa clicando no botão de **Reservar pelo WhatsApp**, ele abre uma **janela gratuita de 24 horas**. Dentro dessa janela, a API Oficial pode responder automaticamente com o link do grupo `#bairro001` a **custo ZERO (R$ 0,00)**!

---

## 4. Arquitetura Híbrida Sugerida (Fases de Evolução)

### Fase 1 — Estrutura no CRM + Banco Supabase (Custo R$ 0)
```sql
ALTER TABLE bairro_paradas
  ADD COLUMN grupo_codigo VARCHAR(20),          -- ex: '#TIJ01'
  ADD COLUMN grupo_whatsapp_link TEXT,          -- ex: 'https://chat.whatsapp.com/...'
  ADD COLUMN grupo_ativo BOOLEAN DEFAULT TRUE;

ALTER TABLE clientes
  ADD COLUMN grupo_codigo_atual VARCHAR(20),
  ADD COLUMN convite_grupo_enviado_em TIMESTAMP;
```
* Painel `RotasTab` permite colar o link e o código `#bairro001` de cada grupo.
* Painel `CrmTab` filtra clientes "Fora do Grupo" e exibe botão rápido de envio + integração pós-pedido no PWA.

### Fase 2 — Automação Completa (Webhook Supabase + n8n)
* **Chip Principal (Atendimento / Reservas):** **WhatsApp Cloud API Oficial** respondendo automaticamente na janela gratuita (24h) com confirmação + link do grupo `#bairro001` + lembrete de fidelidade/aniversário.
* **Opcional (Disparo de Cartazes nos Grupos):** **Evolution API** em VPS própria (~R$ 40/mês) com chip secundário administrador dos grupos, disparando automaticamente o card do Estúdio Canvas na véspera da rota de cada bairro.
