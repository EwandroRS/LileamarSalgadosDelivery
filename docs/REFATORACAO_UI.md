# Relatório de Refatoração Visual — Lileamar Salgados Delivery

> **Resultado da Fase 2:** refatoração completa da camada de apresentação (React 19 + TypeScript + Tailwind CSS v4 + Vite) preservando 100% da identidade de marca da Lileamar Salgados e mantendo **zero alteração** em lógica de negócio, estado, persistência, contratos Firebase, validação de CPF, cálculo de pontos ou dependências (`package.json` intocado).

---

## 1. Métricas de Qualidade Antes vs. Depois

| Critério auditado nos componentes `.tsx` e `index.html` | Antes | Depois |
| :--- | :---: | :---: |
| Cores hexadecimais soltas nos componentes (`bg-[#...]`, `text-[#...]`) | **389** (37 hex únicos) | **0** |
| Classes arbitrárias do Tailwind (`w-[...]`, `text-[11px]`, `top-[140px]`, etc.) | **421** | **0** |
| Gradientes decorativos (`bg-gradient-*`) | **3** | **0** |
| Efeitos de blur/glow/glassmorphism (`backdrop-blur-*`, `blur-xl`) | **8** | **0** |
| Animações decorativas / `transition-all` / `hover:scale` / `hover:-translate-y` | **19+** | **0** |
| Emojis usados como ícone ou decoração | **0** | **0** |
| Raios inflados (`rounded-2xl`, `rounded-3xl`) | **45+** | **0** (3 níveis via token) |
| Valores monetários com `tabular-nums` (`.price-num`) | **0%** | **100%** |
| Fechamento por tecla `Escape` e trava de scroll do `body` nos modais | **1 de 4** | **4 de 4** |
| Diferença (`git diff`) em `services/`, `types/`, `utils/`, `data/`, `package.json` | — | **0 linhas alteradas** |

---

## 2. Antes e Depois por Etapa (com Decisões de Design)

### Etapa 1 — Tokens & Base CSS (`@theme` no Tailwind v4)
- **Commit:** `7533a76` (`style(tokens): centralize brand design tokens in Tailwind v4 @theme`)
- **Arquivos:** `src/index.css`, `index.html`, `docs/AUDITORIA_UI.md`
- **Antes:** `src/index.css` definia 10 variáveis `:root` órfãs (nunca referenciadas pelos componentes) e 5 keyframes, incluindo flutuação infinita (`floatGentle`) e `popIn` elástico; `index.html` tinha hexadecimais soltos no `<body>`.
- **Depois:** sistema de tokens semânticos completo registrado em `@theme`:
  - **Superfícies, Bordas e Texto:** `surface-page` (`#F8F7F4`), `surface-card` (`#FFFFFF`), `surface-subtle` (`#F1F2EE`), `border-subtle` (`#E5E7E2`), `border-strong` (`#CFD5CE`), `ink-primary` (`#141A15`), `ink-secondary` (`#525E54`), `ink-muted` (`#6B776D`).
  - **Marca:** `brand` (`#0F3D1E`), `brand-dark` (`#0A2B15`), `brand-hover` (`#174E2A`), `brand-soft` (`#E8F1EB`), `brand-border` (`#C5D6CB`), `brand-on-dark` (`#C6DFCD`).
  - **Fidelidade (isolada semanticamente):** `loyalty-accent` (`#FDE68A`), `loyalty-border` (`#F5D061`), `loyalty-soft` (`#FEF7E0`), `loyalty-ink` (`#92400E`), `loyalty-gold` (`#B45309`).
  - **Feedback:** `danger` (`#B91C1C`), `danger-soft` (`#FEF2F2`), `danger-border` (`#FECACA`).
  - **Forma contida:** 3 raios (`rounded-control` = `10px`, `rounded-card` = `14px` e `rounded-full`) e 2 sombras (`shadow-card` e `shadow-overlay`).
  - **Tipografia financeira e Acessibilidade:** classe `.price-num` (`Plus Jakarta Sans` + `tabular-nums`), `:focus-visible` global com contorno `2px solid var(--color-brand)` e blindagem completa de `@media (prefers-reduced-motion: reduce)`.

### Etapa 2 — Componentes Base Consolidados (`src/components/ui/`)
- **Commit:** `784352b` (`refactor(ui): add consolidated token-based UI primitives`)
- **Arquivos criados:**
  - `src/components/ui/Button.tsx`
  - `src/components/ui/Input.tsx` (`Input` + `Textarea`)
  - `src/components/ui/Badge.tsx`
  - `src/components/ui/Chip.tsx`
  - `src/components/ui/SegmentedControl.tsx`
  - `src/components/ui/QuantityStepper.tsx`
  - `src/components/ui/ModalSheet.tsx`
  - `src/components/ui/EmptyState.tsx`
  - `src/components/ui/index.ts`
- **Decisão de design:** eliminadas +18 duplicações manuais de botões, 5 inputs divergentes, 3 steppers de quantidade incompatíveis, 4 estados vazios ad-hoc e 4 estruturas de modal/drawer copiadas. Todos os controles interativos primários respeitam `min-h-11` (**44px**) e usam `transition-colors duration-150`.

### Etapa 3 — Header, Navegação Mobile & Vitrine (`Header`, `HeroShowcase`, `LoyaltyBanner`, `App`)
- **Commit:** `1d9aef2` (`refactor(shell): declutter header, mobile nav and home showcase with brand tokens`)
- **Arquivos:** `src/components/Header.tsx`, `src/components/HeroShowcase.tsx`, `src/components/LoyaltyBanner.tsx`, `src/App.tsx`
- **Antes:**
  - `Header` com gradiente de 3 verdes, aura amarela borrada atrás do logo, logo flutuando sem parar, dourado vazando no seletor *Entrega/Retirada*, no foco da busca e no badge laranja da sacola; mobile não tinha seletor *Entrega/Retirada* antes do checkout.
  - `HeroShowcase` com estrutura genérica de landing page SaaS (texto burocrático sobre CPF + 4 mini-cards iguais) empurrando as categorias mobile para baixo.
  - `LoyaltyBanner` com gradiente verde escuro competindo com o `Header`.
- **Depois:**
  - `Header` em verde-floresta sólido (`bg-brand`), logo estático e limpo, `SegmentedControl` de *Entrega / Retirada* acessível também no mobile, e dourado restrito apenas ao botão/pontuação de Fidelidade.
  - Chips de categorias posicionados **acima** do hero no mobile para navegação imediata com o polegar.
  - `HeroShowcase` redesenhado como vitrine gastronômica assimétrica: foto grande do carro-chefe (*Pastel Carne*) como protagonista + chamada curta e apetitosa + 3 atalhos horizontais *"Saem toda hora no balcão"*.
  - `LoyaltyBanner` em superfície âmbar clara (`bg-loyalty-soft` + `border-loyalty-border`), criando contraste imediato e exclusivo para o tema de pontos.
  - Microcopy reescrita para tom direto de lanchonete (*"Ofertas do dia"*, *"Clássicos da casa"*, *"Fritos e assados na hora"*).

### Etapa 4 — Protagonismo de Produto (`ProductCard`, `ProductModal`)
- **Commit:** `fef08f6` (`refactor(catalog): elevate food photography, smart framing and touch targets in product card and modal`)
- **Arquivos:** `src/components/ProductCard.tsx`, `src/components/ProductModal.tsx`
- **Antes:** todos os 96 itens tinham cards idênticos; `aspect-[4/3] object-cover` cortava o topo e a base das latas e garrafas de 57 bebidas e 13 doces; botões `- / +` tinham `28×28px`; favorito usava coração dourado; `ProductModal` não tratava erro de imagem.
- **Depois:**
  - **Enquadramento inteligente por tipo de produto:** salgados e molhos da casa usam `object-cover` preenchendo todo o quadro; bebidas e doces embalados usam `object-contain p-3 bg-surface-card` exibindo latas/garrafas inteiras e ocultando descrições redundantes (ex.: repetir *"Coca-Cola Zero lata 350ml"* abaixo do título *"Coca cola lata zero 350ml"*).
  - **Hierarquia real entre itens:** ofertas do dia recebem contorno `border-brand ring-1 ring-brand/15` + selo sólido `Oferta`; itens já adicionados à sacola destacam a borda e abrem `QuantityStepper` de toque confortável (`36px–40px`); botão de favorito ampliado para `40×40px` sem dourado.
  - **`ProductModal`:** usa `ModalSheet` unificado, fallback elegante quando a imagem falha e CTA com preço calculado em `.price-num`.

### Etapa 5 — Fluxos Críticos de Compra e Conta (`BagPanel`, `CheckoutModal`, `LoyaltyModal`, `OrdersAndAccountView`)
- **Commit:** `f62799f` (`refactor(checkout): improve clarity and hierarchy across bag, checkout, loyalty and orders`)
- **Arquivos:** `src/components/BagPanel.tsx`, `src/components/CheckoutModal.tsx`, `src/components/LoyaltyModal.tsx`, `src/components/OrdersAndAccountView.tsx`
- **Antes:**
  - `BagPanel` tinha ícone `ShoppingBag` em caixinha verde decorativa e ícone dourado `Sparkles` no cross-sell de molhos/refrigerante.
  - `CheckoutModal` não mostrava resumo dos itens sendo pagos e usava o ícone `<CreditCard />` tanto para *Pix* quanto para *Dinheiro*.
  - `OrdersView` omitia dados já gravados no pedido (`deliveryType`, `address`, `paymentMethod`) e pintava todos os status com a mesma pill.
  - `CPFGateCard` cortava o logo com `object-cover` e `AccountView` exibia ícone `User` em quadrado decorativo.
- **Depois:**
  - `BagPanel` direto, sem caixinhas decorativas, cross-sell neutro (*"Vai bem com seu pedido"*), pontos destacados no bloco âmbar e total em `text-xl font-extrabold .price-num`.
  - `CheckoutModal` abre com **Resumo transparente do pedido** (contagem de itens, lista conferível com `Nx Produto` e total), `SegmentedControl` para *Entrega / Retirada no balcão*, confirmação explícita de *"Pago na entrega / Pago na retirada"*, ícones distintos (`QrCode` para Pix, `CreditCard` para Cartão, `Banknote` para Dinheiro), alertas de validação com `role="alert"` e tela de pedido confirmado com recibo estruturado (`<dl>`).
  - `OrdersView` exibe modalidade, forma de pagamento, endereço de entrega, itens com observações e badges diferenciados entre pedidos ativos (*Em preparo* / *Pronto*) e finalizados (*Entregue*).
  - `AccountView` e `LoyaltyModal` alinhados aos tokens `loyalty-*` com barra de progresso até os 100 pontos.

### Etapa 6 — Pente-fino Final, Auditoria Automatizada & Documentação
- **Arquivos:** `src/index.css`, `src/components/ui/ModalSheet.tsx`, `src/components/LoyaltyBanner.tsx`, `src/components/OrdersAndAccountView.tsx`, `docs/REFATORACAO_UI.md`
- **Decisão técnica:** eliminadas até as 3 últimas classes arbitrárias remanescentes (`max-h-[92vh]` convertida no token `--spacing-sheet-max: 92dvh` e `transition-[width]` convertida na classe `.progress-fill`), atingindo **zero absoluto** em valores arbitrários nos `.tsx`.

---

## 3. Lista Completa de Arquivos Alterados / Criados

- **Configuração e Tokens:**
  - `index.html`
  - `src/index.css`
- **Novos Primitivos Consolidados (`src/components/ui/`):**
  - `src/components/ui/Badge.tsx`
  - `src/components/ui/Button.tsx`
  - `src/components/ui/Chip.tsx`
  - `src/components/ui/EmptyState.tsx`
  - `src/components/ui/Input.tsx`
  - `src/components/ui/ModalSheet.tsx`
  - `src/components/ui/QuantityStepper.tsx`
  - `src/components/ui/SegmentedControl.tsx`
  - `src/components/ui/index.ts`
- **Telas e Componentes de Domínio Refatorados:**
  - `src/App.tsx`
  - `src/components/Header.tsx`
  - `src/components/HeroShowcase.tsx`
  - `src/components/LoyaltyBanner.tsx`
  - `src/components/LoyaltyModal.tsx`
  - `src/components/ProductCard.tsx`
  - `src/components/ProductModal.tsx`
  - `src/components/BagPanel.tsx`
  - `src/components/CheckoutModal.tsx`
  - `src/components/OrdersAndAccountView.tsx`
- **Documentação:**
  - `docs/AUDITORIA_UI.md`
  - `docs/REFATORACAO_UI.md`

---

## 4. Pendências Visuais / Decisões Mantidas por Regra

- **Nomes brutos de itens industrializados vindos do PDV:** conforme alinhado na aprovação da Fase 1 (Regra 1), `src/utils/format.ts` (`normalizeProductName`) e `src/data/catalogSnapshot.ts` foram mantidos 100% intocados (ex.: *"Choc Lacta Bombom Ouro Branco"*, *"Pepsi Zero LATA 350ml"*). Quando o cadastro no Firestore/PDV for revisado, a UI já está pronta para exibir nomes editoriais limpos.

---

## 5. Pendências de Produto (Comportamento e Negócio Fora do Escopo Visual)

Registradas conforme a Regra Inegociável 6 para priorização futura de engenharia de produto:

1. **Confirmação antes de limpar a sacola:** o botão *"Limpar"* em `BagPanel` executa `setBag([])` imediatamente sem confirmação ou opção de desfazer (*undo*).
2. **Comportamento de *"Pedir novamente"*:** em `OrdersView`, clicar em *"Pedir novamente"* sobrescreve silenciosamente qualquer item que já estivesse na sacola (`setBag(order.items)`), em vez de mesclar ou perguntar ao cliente.
3. **Abatimento real de pontos de fidelidade no checkout:** o cliente vê seu saldo e a regra de resgate a partir de 100 pontos (`R$ 10,00`), mas ainda não há controle transacional no `CheckoutModal` / `OrderRepository` para descontar os pontos do valor a pagar.
4. **Cálculo de taxa de entrega, pedido mínimo e horário da loja:** não há cálculo de frete por bairro/CEP nem indicação de loja aberta/fechada ou tempo médio de espera.
5. **Fluxos complementares por meio de pagamento:**
   - **Pix:** exibir chave Pix ou QR Code Copia-e-Cola na confirmação caso o pagamento seja antecipado.
   - **Dinheiro:** campo opcional *"Precisa de troco para quanto?"*.
   - **Cartão:** seleção entre Crédito, Débito ou Vale-Refeição.
6. **Campos estruturados de endereço:** separar CEP, rua, número, bairro e complemento/referência para evitar entregas com endereço incompleto.
7. **Verificação de identidade no acesso por CPF:** proteger consulta de histórico/endereço e futuro resgate de créditos com confirmação via WhatsApp/SMS.
8. **Integração real com Firebase + URLs compartilháveis + PWA:** conectar `src/services/index.ts` ao Firestore `salgadinhos-lileamar`, adicionar rotas para compartilhamento direto de produtos no WhatsApp e manifesto PWA se desejado.
