# Auditoria Visual e Arquitetura de UI — Lileamar Salgados Delivery

> **Escopo desta entrega (Fase 1):** auditoria 100% somente leitura do código existente (`index.html`, `src/index.css`, `src/App.tsx`, `src/components/*.tsx`, `src/utils/format.ts`, `src/data/catalogSnapshot.ts`) e plano estruturado para refatoração visual na Fase 2, sem alterar lógica de negócio, estado, contratos de dados, persistência ou regras de fidelidade.

---

## 1. Resumo Executivo

- **Nota de "Cara de IA": 7,5 / 10** *(onde 10 = template puro gerado por LLM e 0 = produto autoral maduro)*.
- **Por que parece gerado por IA hoje:**
  1. **Tokens mortos e hexadecimais espalhados:** `src/index.css` declara 10 CSS variables em `:root`, mas **nenhum componente as consome**. Existem **389 ocorrências de cores hexadecimais soltas** (`bg-[#0F3D1E]`, `text-[#525E54]`, `border-[#E5E7E2]`) distribuídas em **37 variações hex diferentes** (muitas quase idênticas entre si, como `#E5E7E2`, `#DCE0DA`, `#F0F1EC`, `#F1F3EF` ou `#525E54`, `#6B776D`, `#7A867C`, `#8C988E`).
  2. **Ornamentação típica de LLM:** gradientes decorativos de 3 paradas no `Header` e no `LoyaltyBanner`, aura/glow desfocada atrás do logo (`blur-xl bg-[#FDE68A]/20`), animação infinita de flutuação no logo (`animate-float-gentle`), *glassmorphism* gratuito (`backdrop-blur`), caixinhas coloridas com ícones no topo de painéis (`BagPanel`, `AccountView`), `rounded-2xl`/`rounded-3xl` uniforme em tudo e microinterações genéricas (`hover:-translate-y-1`, `group-hover:scale-110`, `transition-all`).
  3. **Diluição semântica do dourado/âmbar:** o amarelo/dourado (`#FDE68A`, `#D97706`) vaza para fora de Fidelidade — aparece no seletor *Entrega/Retirada*, no ícone de *Favoritos*, no anel de foco da busca, no badge de contagem da sacola mobile e no ícone de sucesso do toast.
  4. **Simetria monótona de catálogo:** todos os 96 produtos usam exatamente o mesmo `ProductCard` em grade uniforme, seja um *Pastel de Carne artesanal feito na hora* (carro-chefe da casa com pontos de fidelidade), uma *Oferta* da seção Promoções ou uma *Bala Erlan de R$ 0,20* importada do PDV.
  5. **Fluxo crítico com baixa hierarquia comercial:** no `BagPanel` e no `CheckoutModal`, o valor total não usa `tabular-nums` nem tem protagonismo isolado, o `CheckoutModal` não exibe sequer um resumo dos itens/quantidades que estão sendo pagos, e controles essenciais no mobile têm alvos de toque abaixo de 44px (`h-7 w-7` = 28px nos steppers de quantidade, `h-8` = 32px no botão *Adicionar* mobile).

### Premissas Registradas (Lacunas em aberto)
Como os itens da seção `# LACUNAS` vieram com placeholders `[PREENCHA]`, registramos as seguintes **premissas explícitas de trabalho** (sem adivinhar regras de negócio):
1. **Escopo:** trataremos este repositório exclusivamente como o **web app B2C do consumidor final**, preservando intactos os contratos `src/services/contracts.ts` para integração com o Firebase `salgadinhos-lileamar`.
2. **Contexto físico vs. remoto:** assumimos uso híbrido **mobile-first com uma mão** (links vindos de WhatsApp/Instagram em casa, rua ou trabalho, além de eventual retirada no balcão), mantendo o layout desktop responsivo como canal secundário.
3. **Proporção mobile vs. desktop:** prioridade máxima de ergonomia para **smartphones (360px–430px de largura)**, garantindo alvos de toque ≥ 44px nos controles principais e leitura imediata sob iluminação variável.
4. **Operação (frete, pagamento, resgate):** nenhuma regra nova de frete, troco, QR Pix ou abatimento matemático de pontos será inventada (Regra Inegociável 1 e 6); a interface deixará cristalino o que hoje existe no contrato e registrará o restante em *Pendências de Produto*.
5. **PWA e rotas compartilháveis:** mantida a arquitetura SPA atual por estado (`activeTab`) e tema claro exclusivo, sem adicionar `react-router` ou Service Worker sem solicitação explícita.

---

## 2. Decisão de Marca (Manter) vs. Padrão Genérico de IA (Descartar)

| Elemento atual | Decisão | Justificativa |
| :--- | :---: | :--- |
| Verde-floresta `#0F3D1E` (hover `#174E2A`, superfície suave `#E8F1EB`) | **MANTER** | Cor primária oficial da Lileamar; transmite frescor e contraste AA forte com texto branco e creme. |
| Fundo creme quente `#F8F7F4` + superfícies `#FFFFFF` + texto `#141A15` / `#525E54` | **MANTER** | Base cálida apropriada para gastronomia (evita o branco hospitalar frio) e faz fotos de frituras douradas saltarem. |
| Paleta âmbar/dourada (`#FDE68A`, `#B45309`, `#92400E`, `#FEF7E0`) **apenas em Fidelidade** | **MANTER (Restringir)** | Cria código visual imediato de recompensa/moeda quando usada **exclusivamente** para pontos e saldo de fidelidade. |
| Vermelho `#B91C1C` sobre `#FEF2F2` para erros e ações destrutivas | **MANTER** | Semântica clássica e acessível de alerta/remoção, sem competir com promoções ou marca. |
| Tipografia `Plus Jakarta Sans` (títulos e preços) + `Inter` (corpo e controles) | **MANTER** | Combinação legível, geométrica-humanista e já carregada via Google Fonts; precisa apenas de escala disciplinada e `tabular-nums` nos preços. |
| Logo oficial `/logo-lileamar.png` e fotos reais do Firebase Storage | **MANTER** | Ativos autênticos da lanchonete; devem ganhar protagonismo sem efeitos artificiais ao redor. |
| Gradientes de 3 paradas no `Header` (`#0C3319` → `#0F3D1E` → `#134A25`) e `LoyaltyBanner` | **DESCARTAR** | Ornamento típico de template LLM que suja a nitidez da cor sólida da marca. |
| Glow borrado (`blur-xl bg-[#FDE68A]/20`) e animação infinita (`animate-float-gentle`) no logo | **DESCARTAR** | Efeito artificial de landing page SaaS/crypto; distrai o olhar e desperdiça GPU em celulares. |
| Dourado usado em *Entrega/Retirada*, *Favoritos*, badge da sacola, ring de busca e toast | **DESCARTAR** | Dilui o significado exclusivo do dourado para o Programa Fidelidade. |
| `rounded-2xl` / `rounded-3xl` generalizado + sombras pesadas (`shadow-2xl`) + `backdrop-blur` | **DESCARTAR** | Visual "estufado" genérico; substituir por no máximo 3 raios contidos e bordas sutis. |
| Ícones dentro de quadrados/círculos coloridos decorativos (`BagPanel`, `AccountView`) | **DESCARTAR** | Clichê clássico de dashboard gerado por IA ("ícone em caixinha pastel no canto do card"). |
| `hover:-translate-y-1`, `group-hover:scale-110`, `transition-all` e stagger em lista longa | **DESCARTAR** | Movimento excessivo e mecânico; substituir por transições curtas e específicas (`transition-colors`). |
| Seções e frases com tom de copy genérica (*"Você precisa experimentar"*, *"Explorar Salgados Fritos"*) | **DESCARTAR** | Jargão de e-commerce genérico; substituir por linguagem direta de balcão/lanchonete em pt-BR. |

---

## 3. Inventário Detalhado de "Sinais de IA" no Código

### 3.1. Cor e Superfícies
- **Gradientes decorativos:**
  - `src/components/Header.tsx:47` — `<header className="sticky top-0 z-30 bg-gradient-to-b from-[#0C3319] via-[#0F3D1E] to-[#134A25] text-white shadow-md">`
  - `src/components/LoyaltyBanner.tsx:18` — `bg-gradient-to-br from-[#0F3D1E] via-[#144B26] to-[#1A5D30]`
  - `src/components/LoyaltyBanner.tsx:32` — `bg-gradient-to-t from-black/50 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#0F3D1E]/35`
- **Glows, blobs e glassmorphism gratuitos:**
  - `src/components/Header.tsx:112` — `<div className="pointer-events-none absolute inset-0 rounded-full bg-[#FDE68A]/20 blur-xl transition-opacity duration-300 group-hover:bg-[#FDE68A]/35" />`
  - `src/App.tsx:756` — `bg-white/95 backdrop-blur-sm` (tabbar inferior)
  - `src/App.tsx:810`, `src/components/ProductModal.tsx:40`, `src/components/CheckoutModal.tsx:111`, `src/components/LoyaltyModal.tsx:26` — `backdrop-blur-[2px]` em todos os overlays
  - `src/components/ProductCard.tsx:75` e `src/components/LoyaltyBanner.tsx:33` — `backdrop-blur-xs` em botões/chips sobre foto
- **Vazamento do dourado/âmbar fora de Fidelidade:**
  - `src/components/Header.tsx:59,71` — botão ativo de *Entrega* e *Retirada no balcão* usa `bg-[#FDE68A] text-[#0F3D1E]`
  - `src/components/Header.tsx:95` — ícone de coração em *Favoritos* usa `text-[#FDE68A]`
  - `src/components/Header.tsx:149` — contador de itens na sacola mobile usa `bg-[#D97706]` (âmbar)
  - `src/components/Header.tsx:167` — foco do input de busca usa `focus:ring-[#FDE68A]`
  - `src/components/ProductCard.tsx:77` — botão de favoritar ativo usa `bg-[#0F3D1E] text-[#FDE68A]`
  - `src/App.tsx:733` e `src/App.tsx:746` — ícone `CheckCircle2` do toast e `ShoppingBag` da barra mobile usam `text-[#FDE68A]`
- **Hexadecimais soltos e proliferação de tons próximos (389 ocorrências / 37 hex únicos):**
  - `src/index.css:4-15` define `--brand-primary`, `--surface-page`, etc., mas nunca os registra em `@theme` nem os usa nos `.tsx`.
  - Cinzas-esverdeados quase indistinguíveis espalhados manualmente: `#3F4A41`, `#525E54`, `#6B776D`, `#7A867C`, `#8C988E`, `#C5D1C8`, `#DCE0DA`, `#E5E7E2`, `#F0F1EC`, `#F1F3EF`, `#F8F7F4`, `#FAF9F6`.
- **Raios inflados e sombras pesadas:**
  - `rounded-3xl` / `rounded-t-3xl` + `shadow-2xl` nos 3 modais (`ProductModal.tsx:44`, `CheckoutModal.tsx:115`, `LoyaltyModal.tsx:30`) e `rounded-2xl` em praticamente todo card, input, alerta e botão flutuante.

### 3.2. Tipografia e Hierarquia
- **Tamanhos arbitrários fora de escala:**
  - `text-[10px]` (`src/App.tsx:796`), `text-[11px]` (`src/App.tsx:344,412,534,761`, `Header.tsx:57,69,149`, `BagPanel.tsx:121,137`, `ProductCard.tsx:58,64`), `text-[14px]` e `text-[15px]` (`ProductCard.tsx:91`).
- **Preços sem `tabular-nums` e sem hierarquia consistente:**
  - Em `ProductCard.tsx:100` (`text-sm font-bold text-[#0F3D1E] sm:text-base`), `BagPanel.tsx:87` (`text-xs font-semibold`), `BagPanel.tsx:160` (`text-lg font-bold text-[#141A15]`), `CheckoutModal.tsx:300` (embutido dentro do texto do botão `Confirmar pedido · R$ XX,XX`), nenhum preço usa `tabular-nums`, fazendo colunas de valores em `OrdersView.tsx:191` e `BagPanel` desalinharem dígitos.
- **Excesso de `uppercase tracking-wider text-xs font-semibold`:**
  - Usado repetidamente como muleta de hierarquia em `App.tsx:344,412`, `ProductModal.tsx:93`, `BagPanel.tsx:121`, `CheckoutModal.tsx:138,165,200,216`, `LoyaltyModal.tsx:61`, `OrdersAndAccountView.tsx:274`.

### 3.3. Layout, Composição e Ergonomia Mobile
- **Composição de template previsível:**
  - `HeroShowcase.tsx:31-98` — bloco branco com *eyebrow pill* (`Preparados na hora`) + `h1` + parágrafo explicativo + 2 botões + mini-grid de 4 cards ao lado. Em um celular de 375px, esse bloco empurra o cardápio real e o banner de fidelidade para baixo da primeira dobra, retardando o clique de quem abriu o link com fome.
- **Ausência de diferenciação entre categorias de produto:**
  - `ProductCard.tsx:31-139` trata um *Pastel Sonho de Valsa* feito na hora exatamente igual a um *Chiclete Bubbaloo de R$ 0,50*. Produtos em promoção (`isPromo`) recebem apenas uma pill verde discreta `Oferta` (`ProductCard.tsx:58`) idêntica à cor primária da marca, sem destaque real de oportunidade.
- **Ícones decorativos encaixotados:**
  - `BagPanel.tsx:37-39` — `<div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#0F3D1E]"><ShoppingBag /></div>`
  - `OrdersAndAccountView.tsx:252-254` — `<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F1EB] text-[#0F3D1E]"><User /></div>`
  - `BagPanel.tsx:64-66` — `<div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F7F4] text-[#8C988E]"><ShoppingBag /></div>`
- **Alvos de toque abaixo do mínimo de 44×44px (WCAG / uso com uma mão):**
  - `ProductCard.tsx:110,121` — botões `-` e `+` com `h-7 w-7` (**28×28px**).
  - `ProductCard.tsx:131` — botão `Adicionar` mobile com `h-8` (**32px** de altura).
  - `ProductCard.tsx:75` — botão de favorito sobre a foto com `h-8 w-8` (**32×32px**).
  - `BagPanel.tsx:97,108` — botões `-` e `+` da sacola com `h-7 w-7` (**28×28px**).
  - `Header.tsx:54-77` e `App.tsx:514-526` — botões de ordenação e modalidade com `py-1` (**~24px** de altura).
  - `LoyaltyModal.tsx:44` e `CheckoutModal.tsx:126` — botão fechar modal com `h-8 w-8` (**32×32px**).
- **Assimetria mobile vs. desktop na escolha de Entrega/Retirada:**
  - No desktop (`Header.tsx:49-79`), há uma barra superior dedicada para alternar *Entrega* vs. *Retirada no balcão*. No mobile (`lg:hidden`), essa escolha desaparece até o último passo (`CheckoutModal`).

### 3.4. Interação e Movimento
- **Animação infinita desnecessária:**
  - `src/index.css:28-35,84-86` e `Header.tsx:116` — `animate-float-gentle` move o logo da lanchonete para cima e para baixo eternamente.
- **Scale, translate e `transition-all` generalizados:**
  - `HeroShowcase.tsx:53,60,75,82` — `transition-all`, `active:scale-95`, `hover:-translate-y-1`, `group-hover:scale-110 duration-500`.
  - `LoyaltyBanner.tsx:30,68,79` — `group-hover:scale-105 duration-500`, `transition-all`, `active:scale-95`.
  - `ProductCard.tsx:32,47,131` — `animate-fade-up` com `animationDelay` escalonado em grade de até 57 bebidas, `transition-all duration-250 hover:-translate-y-1`, `group-hover:scale-105`, `active:scale-95`.

### 3.5. Conteúdo, Microcopy e Dados do Catálogo na UI
- **Emojis e idioma:**
  - **Ponto positivo confirmado:** 0 emojis no código e 100% dos textos visíveis em `pt-BR`.
- **Microcopy com tom de template / explicando o óbvio:**
  - `App.tsx:302-303` — *"Você precisa experimentar / Sugestões da casa preparadas na hora"* (título publicitário vago; além disso, o link *"Ver todos"* nas 3 seções da home (`App.tsx:608`) força sempre `setActiveCategory('salgados-fritos')`, mesmo na seção *Promoções*).
  - `HeroShowcase.tsx:44-47` — *"Monte sua sacola sem cadastro prévio e informe seu CPF somente no fechamento do pedido para acumular pontos."* (texto instrucional burocrático ocupando a área mais nobre de apetite visual).
  - `HeroShowcase.tsx:55` — *"Explorar Salgados Fritos"* ("Explorar" é verbo típico de tradução literal de *"Explore"* em templates de IA; em lanchonete brasileira pede-se *"Ver salgados fritos"*).
- **Nomes de produtos vindos do PDV mal normalizados na camada visual:**
  - `src/utils/format.ts:17-47` (`normalizeProductName`) só normaliza strings 100% maiúsculas e mantém `LATA` e `PET` gritando em caixa alta ou abreviações truncadas de nota fiscal:
    - `"CHOC.LACTA BOMBOM OURO BRANCO"` vira **`"Choc Lacta Bombom Ouro Branco"`**
    - `"CHICLE ADAMS BUBBALOO TUTTI FRUTI"` vira **`"Chicle Adams Bubbaloo Tutti Fruti"`**
    - `"DROPS ADAMS HALLS CEREJA"` vira **`"Drops Adams Halls Cereja"`**
    - `"PEPSI ZERO LATA 350ML"` vira **`"Pepsi Zero LATA 350ml"`**
    - `"Coca cola 2Litros"` e `"Guaraná antartica zero pet 200ml"` permanecem com capitalização quebrada (`Coca cola`, `antartica`, `2Litros` colado) porque não entram no `isMostlyUpper`.
  - *(Nota de respeito à Regra 1: na Fase 2, se ajustarmos a formatação de exibição ou mantivermos `format.ts` intacto, validaremos antes se uma função puramente visual de apresentação de título `formatDisplayProductName` é permitida sem tocar nos dados persistidos).*
- **Tratamento de fotos heterogêneas e fallback:**
  - O catálogo mistura fotos horizontais de salgados tiradas via WhatsApp (`object-cover` corta bordas) com fotos verticais/quadradas de latas e garrafas em fundo branco (`1785690801940_image.png`), onde `aspect-[4/3] object-cover` decepa o topo e a base das garrafas/latas de refrigerante!
  - `ProductModal.tsx:48-52` não possui tratamento `onError` de imagem (diferente do `ProductCard.tsx:46-53`), exibindo ícone de imagem quebrada do navegador se a URL falhar.

---

## 4. Componentes Duplicados ou Candidatos à Consolidação

Hoje não existe pasta `src/components/ui/`. Os mesmos padrões visuais foram copiados e colados com pequenas divergências:

1. **`Button` (repetido +18 vezes com variações manuais):**
   - Primário verde (`rounded-xl bg-[#0F3D1E] px-4 py-... font-semibold text-white hover:bg-[#174E2A]`) recriado manualmente em `App.tsx:568`, `HeroShowcase.tsx:53`, `ProductCard.tsx:131`, `ProductModal.tsx:137`, `BagPanel.tsx:168`, `CheckoutModal.tsx:157,296`, `OrdersAndAccountView.tsx:89,156,287`.
   - Secundário/outline recriado com bordas ora `#DCE0DA`, ora `#E5E7E2`, ora `#0F3D1E/25`.
2. **`Modal` / `BottomSheet` (3 cópias quase idênticas):**
   - `ProductModal.tsx:35-61`, `LoyaltyModal.tsx:22-48`, `CheckoutModal.tsx:107-130` (e variação drawer em `App.tsx:806-842`). Apenas `ProductModal` escuta a tecla `Escape`; `LoyaltyModal` e `CheckoutModal` **não fecham com `Escape`** e nenhum trava o scroll do `body`.
3. **`QuantityStepper` (3 implementações diferentes):**
   - `ProductCard.tsx:105-125` (fundo verde suave, botões `h-7 w-7`), `ProductModal.tsx:109-129` (fundo creme, botões `h-9 w-9`), `BagPanel.tsx:92-112` (fundo creme, botões `h-7 w-7`).
4. **`Input` / `Field` (5 campos copiados manualmente):**
   - `CheckoutModal.tsx:204,258,275`, `OrdersAndAccountView.tsx:56,70` e `ProductModal.tsx:97` (`textarea`), alternando entre `bg-white` e `bg-[#F8F7F4]` sem critério claro.
5. **`SegmentedControl` (seletores mutuamente exclusivos):**
   - Modalidade *Entrega vs. Retirada* no `Header.tsx:53-78`, modalidade *Entrega vs. Retirada* no `CheckoutModal.tsx:168-194`, pagamento *Pix / Cartão / Dinheiro* no `CheckoutModal.tsx:219-241` (onde *Pix* e *Dinheiro* usam curiosamente o ícone `<CreditCard />`!) e ordenação em `App.tsx:506-527`.
6. **`Badge` / `Chip`:**
   - Selos de fidelidade (`+X pts`), selo de oferta, pills de categoria mobile (`App.tsx:463-495`) e badge de status do pedido (`OrdersAndAccountView.tsx:180`).
7. **`EmptyState`:**
   - 4 blocos vazios estruturalmente iguais mas estilizados à mão: busca vazia (`App.tsx:555-572`), favoritos/categoria vazia (`App.tsx:649-660`), sacola vazia (`BagPanel.tsx:63-73`) e histórico de pedidos vazio (`OrdersAndAccountView.tsx:145-160`).

---

## 5. Proposta de Sistema de Design Enxuto (Tailwind v4 `@theme`)

### 5.1. Tokens Semânticos de Cor
Organizados em `src/index.css` via `@theme` para gerar utilitários nativos (`bg-surface-page`, `text-ink-primary`, `bg-brand`, `bg-loyalty-soft`, etc.) — **zero hex solto nos componentes**:

| Grupo | Token Tailwind (`@theme`) | Valor Hex | Uso estrito |
| :--- | :--- | :---: | :--- |
| **Superfícies** | `--color-surface-page` | `#F8F7F4` | Fundo geral creme da aplicação |
| | `--color-surface-card` | `#FFFFFF` | Cards, painéis, modais e inputs ativos |
| | `--color-surface-subtle` | `#F1F2EE` | Fundo secundário (controles inativos, áreas de mídia) |
| **Bordas** | `--color-border-subtle` | `#E5E7E2` | Divisórias e contorno padrão de cards |
| | `--color-border-strong` | `#CFD5CE` | Contorno de inputs, botões secundários e hover |
| **Texto (Ink)** | `--color-ink-primary` | `#141A15` | Títulos, nomes de produto e valores principais (contraste > 14:1) |
| | `--color-ink-secondary` | `#525E54` | Descrições, subtítulos e labels auxiliares (contraste > 6:1) |
| | `--color-ink-muted` | `#6B776D` | Placeholders e metadados secundários (contraste ≥ 4.6:1 em branco) |
| **Marca (Brand)** | `--color-brand` | `#0F3D1E` | Header sólido, CTAs primários, preços, estado selecionado |
| | `--color-brand-hover` | `#174E2A` | Hover/active de ações primárias |
| | `--color-brand-soft` | `#E8F1EB` | Superfície de item selecionado, destaque sutil e status ativo |
| | `--color-brand-on-dark` | `#C6DFCD` | Texto secundário sobre fundo `--color-brand` |
| **Fidelidade** | `--color-loyalty-accent` | `#FDE68A` | Destaque de pontos **exclusivamente** sobre fundo verde escuro |
| | `--color-loyalty-border` | `#F5D061` | Borda de blocos de fidelidade em fundo claro |
| | `--color-loyalty-soft` | `#FEF7E0` | Fundo de selos, banner interno e saldo de pontos |
| | `--color-loyalty-ink` | `#92400E` | Texto e ícone de pontos sobre `--color-loyalty-soft` (AA+) |
| | `--color-loyalty-gold` | `#B45309` | Ícones de destaque de fidelidade em fundo claro |
| **Feedback** | `--color-danger` | `#B91C1C` | Mensagens de erro e ação destrutiva (*Limpar*, remover) |
| | `--color-danger-soft` | `#FEF2F2` | Fundo de alerta de erro |
| | `--color-success` | `#0F3D1E` | Confirmação de pedido (usa o próprio verde da marca, coeso) |

### 5.2. Escala Tipográfica e Preços
- **Famílias:** `--font-display: 'Plus Jakarta Sans', sans-serif` (títulos, seções e todos os valores monetários) e `--font-sans: 'Inter', sans-serif` (corpo, inputs, botões e metadados).
- **Escala enxuta (sem `text-[10px]`, `text-[11px]`, `text-[15px]`):**
  - `text-xs` (12px / 16px) — badges, contadores, notas auxiliares.
  - `text-sm` (14px / 20px) — corpo padrão, inputs, botões, descrições curtas.
  - `text-base` (16px / 22px) — títulos de card de produto e subtítulos de painel (`font-display font-bold`).
  - `text-lg` (18px / 24px) — títulos de modal, cabeçalhos de seção e subtotais (`font-display font-bold`).
  - `text-xl` / `text-2xl` (20px–24px) — título principal da vitrine e total final do checkout (`font-display font-extrabold`).
- **Regra para preços:** classe utilitária `.price-num` (`font-display font-bold tabular-nums tracking-tight`), garantindo alinhamento vertical perfeito em listas e destaque imediato.

### 5.3. Forma: No Máximo 3 Raios e 2 Sombras
- **3 Raios:**
  1. `--radius-control: 0.625rem` (`10px` / `rounded-control`) — botões, inputs, steppers, segmented controls.
  2. `--radius-card: 0.875rem` (`14px` / `rounded-card`) — cards de produto, painéis laterais, modais e bottom-sheets (no topo).
  3. `rounded-full` — apenas para indicadores circulares (contadores numéricos e chips de filtro rápido).
- **2 Sombras:**
  1. `--shadow-card: 0 1px 2px rgba(20, 26, 21, 0.05)` — elevação mínima; a separação principal vem de `border-border-subtle` sobre `bg-surface-page`.
  2. `--shadow-overlay: 0 12px 32px rgba(20, 26, 21, 0.16)` — reservada exclusivamente a elementos flutuantes (barra fixa mobile *"Ver sacola"*, toast e modais).

### 5.4. Espaçamento e Alvos de Toque
- **Alvos de toque (mobile-first):** altura mínima de **44px (`min-h-11`)** para botões primários/secundários, inputs, itens da tabbar, seletor *Entrega/Retirada*, opções de pagamento e botão fechar de modais; nos steppers compactos dentro de cards, área clicável mínima de **40px–44px** sem espremer o layout.

---

## 6. Avaliação Visual dos Fluxos Críticos

### 6.1. `BagPanel` (Sacola lateral e Drawer mobile)
- **Problemas atuais:**
  - Ícone `ShoppingBag` em quadrado verde decorativo no topo compete com o título; botão *Limpar* fica perigosamente próximo e discreto mas sem hierarquia clara de ação destrutiva.
  - Steppers `h-7 w-7` difíceis de acertar com o polegar no drawer mobile.
  - Bloco de cross-sell (*"Combine com seu pedido"*) usa ícone `Sparkles` dourado (`text-[#B45309]`), confundindo sugestão comercial com pontos de fidelidade.
  - Linha de `Subtotal` tem peso visual tímido perto do botão `Finalizar pedido`.
- **Solução visual na Fase 2:**
  - Cabeçalho limpo e direto (`Sua sacola · 3 itens`), steppers com alvo de toque confortável, cross-sell enxuto com estética neutra/verde da marca (sem dourado), resumo financeiro com `tabular-nums` bem destacado acima de um CTA inequívoco (`Fechar pedido · R$ XX,XX`).

### 6.2. `CheckoutModal` (Fechamento do pedido)
- **Problemas atuais:**
  - **Ponto cego grave de confiança:** o cliente preenche endereço, pagamento e CPF **sem ver o resumo do que está comprando** nem a quantidade de itens — o valor só aparece espremido no rótulo do botão final (`Confirmar pedido · R$ 34,50`).
  - Os 3 botões de pagamento (*Pix*, *Cartão*, *Dinheiro*) usam exatamente o mesmo ícone `<CreditCard />`, gerando ruído cognitivo imediato (parecem 3 tipos de cartão).
  - Não fica claro visualmente se o pagamento será feito na entrega/retirada.
  - Ordem do formulário coloca CPF dentro de uma caixa cinza antes do botão, mas sem separar visualmente "Como você vai receber", "Como vai pagar" e "Total a pagar".
- **Solução visual na Fase 2 (sem alterar estado nem payload):**
  - Adicionar no topo do checkout uma **faixa compacta de resumo do pedido** (quantidade de itens, itens resumidos/colapsáveis ou linha direta de conferência + valor total em destaque `tabular-nums` e badge de pontos a ganhar).
  - Ícones corretos e distintos do `lucide-react` para cada meio de pagamento: `QrCode` (ou `Smartphone`) para **Pix**, `CreditCard` para **Cartão** e `Banknote` para **Dinheiro**, em `SegmentedControl` de 44px+ com indicação clara de seleção.
  - Destaque inequívoco para a modalidade ativa (*Entrega no endereço* vs. *Retirada no balcão*), estados de erro com ícone de alerta e `role="alert"` acessível.

### 6.3. `OrdersView` & `AccountView` (Acompanhamento e Fidelidade)
- **Problemas atuais:**
  - `CPFGateCard` usa miniatura do logo espremida com `object-cover` dentro de uma caixinha `h-10 w-10` com borda translúcida (`OrdersAndAccountView.tsx:37-43`), cortando o logotipo.
  - Na lista de pedidos (`OrdersView`), todos os status (`recebido`, `preparando`, `pronto`, `entregue`) recebem exatamente a mesma pill verde (`bg-[#E8F1EB] text-[#0F3D1E]`), dificultando bater o olho e distinguir um pedido *Em preparo* de um já *Entregue*.
  - Faltam informações já existentes no `OrderRecord` que dão segurança ao cliente pós-compra: **modalidade (`Entrega` / `Retirada`), endereço informado e forma de pagamento (`Pix` / `Cartão` / `Dinheiro`)** estão salvos no objeto `order`, mas a UI atual simplesmente não os exibe no card do pedido!
- **Solução visual na Fase 2:**
  - Exibir nos cards de `OrdersView` os metadados já presentes em `OrderRecord` (`deliveryType`, `address`, `paymentMethod`) com hierarquia limpa, preços `tabular-nums`, diferenciação visual clara entre status em andamento vs. concluído, e botão `Pedir novamente` com alvo de toque adequado.

---

## 7. Pendências de Produto (Fora do Escopo Visual — Regra 6)

Os itens abaixo envolvem regras de negócio, fluxos transacionais ou estado e **NÃO serão alterados na refatoração visual**, ficando documentados para evolução futura do produto:

1. **Confirmação em ações destrutivas / sobrescrita de estado:**
   - Clicar em *"Limpar"* no `BagPanel` esvazia a sacola instantaneamente sem confirmação ou *undo*.
   - Clicar em *"Pedir novamente"* em `OrdersView` substitui silenciosamente os itens que já estavam na sacola atual (`setBag(order.items)`).
2. **Regras financeiras de frete e pedido mínimo:**
   - Não há cálculo nem exibição de taxa de entrega por bairro/CEP, tempo estimado de preparo/entrega ou trava de loja aberta/fechada.
3. **Resgate efetivo de pontos no Checkout:**
   - Embora os textos informem que *"Ao completar 100 pontos (R$ 10,00), o resgate fica liberado direto no seu pedido"*, não existe campo/toggle no `CheckoutModal` ou `orderService.createOrder` para abater saldo de pontos do `total`.
4. **Fluxos complementares de pagamento:**
   - **Pix:** não há exibição de chave Pix / QR Code Copia-e-Cola após confirmar o pedido.
   - **Dinheiro:** não há campo *"Precisa de troco para quanto?"*.
   - **Cartão:** não há distinção entre Crédito, Débito ou Vale-Refeição para levar a maquininha correta.
5. **Estruturação de endereço:**
   - Endereço é capturado em uma única string livre (`address`), sem campos separados para rua, número, bairro e referência/complemento.
6. **Autenticação de CPF sem verificação:**
   - Qualquer CPF matematicamente válido consulta histórico de pedidos e saldo de pontos sem validação por código SMS/WhatsApp.
7. **Sincronização real com Firebase e roteamento por URL:**
   - Repositórios atuais rodam em `localStorage` (`SnapshotCatalogRepository` / `LocalOrderRepository`) e a navegação não gera URLs compartilháveis por produto ou categoria.

---

## 8. Plano de Refatoração Priorizado (Fase 2)

Cada etapa será pequena, testada com `tsc -b` + `vite build` e consolidada em um commit próprio:

| Etapa | Foco | Impacto × Esforço | O que será feito |
| :---: | :--- | :---: | :--- |
| **Etapa 1** | **Tokens & Base CSS (`@theme`)** | Alto × Baixo | Configurar `@theme` no `src/index.css` com paleta semântica (`surface`, `border`, `ink`, `brand`, `loyalty`, `danger`), tipografia, 3 raios, 2 sombras, utilitário `.price-num` (`tabular-nums`), foco acessível `:focus-visible` e remoção de keyframes decorativos (`floatGentle`, `popIn` exagerado). Atualizar `index.html`. |
| **Etapa 2** | **Componentes Base de UI (`src/components/ui/`)** | Alto × Médio | Criar componentes enxutos, tipados e sem dependências externas: `Button`, `Input` (e `Textarea`), `Badge`, `Chip`, `SegmentedControl`, `QuantityStepper`, `ModalSheet` (com suporte universal a `Escape`, lock de scroll e anatomia bottom-sheet/dialog) e `EmptyState`. |
| **Etapa 3** | **Header, Navegação Mobile & Vitrine (`Header`, `HeroShowcase`, `LoyaltyBanner`, `App`)** | Alto × Médio | Remover gradiente e glow/flutuação do logo; tornar seletor *Entrega/Retirada* acessível também no mobile; restringir dourado 100% à fidelidade; compactar abertura da vitrine para priorizar comida acima da dobra; corrigir microcopy de seções e estados vazios. |
| **Etapa 4** | **Protagonismo de Produto (`ProductCard`, `ProductModal`)** | Muito Alto × Médio | Diferenciar visualmente salgados artesanais/destaques e promoções de itens industrializados de conveniência; resolver enquadramento de fotos (salgados em `object-cover` quente vs. bebidas/embalagens sem corte destrutivo + fallback elegante também no modal); garantir alvos de toque ≥ 44px e preços `tabular-nums`. |
| **Etapa 5** | **Fluxos Críticos de Compra e Conta (`BagPanel`, `CheckoutModal`, `LoyaltyModal`, `OrdersAndAccountView`)** | Muito Alto × Médio | Refatorar `BagPanel` (sem ícone encaixotado, sem dourado no cross-sell, total cristalino); enriquecer `CheckoutModal` com resumo visual do pedido, ícones reais para Pix/Cartão/Dinheiro e hierarquia clara de confirmação; exibir modalidade/pagamento/endereço já existentes nos cards de `OrdersView` e lapidar `CPFGateCard`/`AccountView`. |
| **Etapa 6** | **Pente-fino Final, Verificação & `docs/REFATORACAO_UI.md`** | Médio × Baixo | Varredura automatizada garantindo zero gradientes decorativos, zero hex soltos, zero valores arbitrários evitáveis e contraste/foco AA; build completo e geração do relatório `docs/REFATORACAO_UI.md` com antes/depois por etapa. |
