# RELATÓRIO TÉCNICO DE IMPLEMENTAÇÃO — GOLDMAN METAIS

**Projeto:** Expansão Multi-Unidades, SEO Técnico, SEO Local, GEO/AEO, UX/CRO e Performance Web  
**Cliente:** Goldman Metais (`https://goldmanmetais.com.br/`)  
**Unidades Comerciais:** Ourinhos/SP e Botucatu/SP  
**Data:** 30 de novembro de 2026  

---

## 1. Diagnóstico do Site Anterior

Antes de iniciar qualquer modificação, foi realizada uma auditoria completa no diretório do projeto e no histórico Git (`branch main`, último commit `ecaed8c`):

### 1.1 O que já funcionava bem e foi preservado
- **Identidade Visual Consolidada:** Paleta escura sofisticada (`#0F0F0F`, `#141414`, `#1A1A1A`) combinada com gradiente dourado metálico (`#BF953F` → `#FCF6BA` → `#B38728` / `#D4AF37`) e tipografia clássica/moderna (`Playfair Display` + `Montserrat`).
- **Fotografia Real em Ourinhos:** Imagem autêntica da bancada de avaliação (`assets/images/mesa1.webp`, 46,2 KB) com balança de precisão e identidade da empresa na parede.
- **Simulador de Ouro 18k (`/simulador/`):** Ferramenta interativa funcional e leve para estimativa de valor por grama, com forte apelo de conversão.
- **Conteúdo Rico na LP `/vender-ouro-em-ourinhos/`:** Seções bem estruturadas explicando quilates (8k a 24k), tipos de peças compradas, passo a passo em 4 etapas e perguntas frequentes (FAQ).
- **Prova Social:** Depoimentos reais de clientes e destaque de avaliação 5.0 estrelas no Google.

### 1.2 Limitações e problemas técnicos identificados na auditoria
1. **Foco Exclusivo em Ourinhos no `index.html`:** A página principal (`/`), seus metadados (`<title>`, `<meta name="description">`), seu `H1` e seu Schema.org representavam exclusivamente a loja de Ourinhos, sem contemplar a nova unidade de Botucatu/SP.
2. **Ausência das Páginas `/ourinhos/`, `/botucatu/` e `/bio/`:** Os diretórios `ourinhos/` e `botucatu/` continham apenas arquivos de imagem em subpastas `assets/`, sem arquivos `index.html`, e o diretório `bio/` não existia.
3. **Imagens Pesadas em PNG na pasta `botucatu/assets/`:**
   - `Centro Comercial Botucatu Home Trade.png` possuía **2.329 KB (2,33 MB)** em `1254×1254`;
   - `escritorio-botucatu.png` possuía **2.254 KB (2,25 MB)** em `1254×1254`;
   - `logo-goldman-png.png` possuía **70,9 KB** em PNG sem versão WebP.
4. **Problemas de SEO Técnico no `index.html` original:**
   - Ausência de tag `<link rel="canonical">`;
   - `<meta property="og:image">` e imagem do Schema.org apontavam para um placeholder genérico externo (`https://via.placeholder.com/1200x630/...`);
   - Ausência de `sitemap.xml` e `robots.txt` na raiz do domínio;
   - Presença de `AggregateRating` hardcoded no JSON-LD de `LocalBusiness`/`PawnShop` sem fonte verificável elegível segundo as diretrizes do Google Search Central para *self-serving reviews*;
   - Link interno quebrado (`../comprar-ouro/`) em `/vender-ouro-em-ourinhos/index.html` (página removida no commit `c780a8f`).
5. **Duplicação de Código e Acessibilidade:**
   - CSS e scripts repetidos inline em cada arquivo HTML;
   - Ausência de link de salto para navegação por teclado (`skip-link`), falta de suporte a `prefers-reduced-motion` no carrossel e textos secundários com contraste inferior a 4.5:1 (`#555` / `#666` sobre `#0F0F0F`).

---

## 2. Arquitetura Implementada

O projeto manteve sua arquitetura HTML5 estática de altíssima velocidade (compatível nativamente com GitHub Pages e `CNAME` `goldmanmetais.com.br`), passando a compartilhar um Design System modular em `/assets/css/goldman.css` e um núcleo JavaScript enxuto em `/assets/js/main.js`:

```text
goldmanmetais.com.br/
├── index.html                          # Página Institucional Principal (Ourinhos, Botucatu e região)
├── ourinhos/
│   ├── index.html                      # Página Local Exclusiva — Unidade Ourinhos
│   └── assets/images/                  # Assets locais preservados
├── botucatu/
│   ├── index.html                      # Página Local Exclusiva — Unidade Botucatu
│   └── assets/                         # PNGs originais preservados + versões WebP
├── bio/
│   └── index.html                      # Página de Links (Linktree Institucional Mobile-First)
├── simulador/
│   └── index.html                      # Simulador de Ouro 18k preservado e integrado
├── vender-ouro-em-ourinhos/
│   └── index.html                      # LP existente preservada com links internos corrigidos
├── index-antigo/                       # Backup existente preservado intacto
├── teste-lp-nova/                      # Backup de teste existente preservado intacto
├── assets/
│   ├── css/
│   │   └── goldman.css                 # Folha de estilos compartilhada (Design System + Responsividade + WCAG 2.2 AA)
│   ├── js/
│   │   └── main.js                     # Menu mobile, FAQ acessível e camada de eventos (dataLayer/gtag/fbq)
│   └── images/
│       ├── logo-goldman-png.png        # Logotipo original PNG (69,3 KB)
│       ├── logo-goldman.webp           # Logotipo WebP otimizado (9,0 KB)
│       ├── logo-goldman-160.webp       # Logotipo WebP compacto para header/favicon (2,9 KB)
│       ├── mesa1.webp                  # Foto real da Unidade Ourinhos 1280x960 (46,2 KB)
│       ├── mesa1-640.webp              # Foto real da Unidade Ourinhos responsiva 640w (17,2 KB)
│       ├── escritorio-botucatu.webp    # Foto real da Sala 301 Botucatu 1000x1000 (81,3 KB)
│       ├── escritorio-botucatu-640.webp# Foto real da Sala 301 Botucatu responsiva 640w (35,1 KB)
│       ├── fachada-botucatu-home-trade.webp     # Foto real do prédio Botucatu Home Trade Center (108,3 KB)
│       ├── fachada-botucatu-home-trade-640.webp # Foto real do prédio responsiva 640w (48,2 KB)
│       ├── og-goldman-metais.jpg       # Imagem de compartilhamento Open Graph JPG 1200x630 (17,6 KB)
│       └── og-goldman-metais.webp      # Imagem de compartilhamento Open Graph WebP 1200x630 (8,7 KB)
├── documentation/
│   ├── promptHistory.md                # Histórico integral de prompts e decisões da sessão
│   └── plano-expansao-goldman-metais.md# Registro de baseline pré-modificação e plano arquitetural
├── robots.txt                          # Diretivas de rastreamento para buscadores e IA
├── sitemap.xml                         # Mapa XML com as 4 URLs canônicas indexáveis
├── README.md                           # Documentação bilíngue (PT-BR / EN) do projeto
└── RELATORIO_IMPLEMENTACAO.md          # Este relatório técnico completo
```

---

## 3. Arquivos Criados

1. `ourinhos/index.html` — Página comercial local dedicada à unidade de Ourinhos/SP.
2. `botucatu/index.html` — Página comercial local dedicada à unidade de Botucatu/SP.
3. `bio/index.html` — Página de links oficial (`/bio/`) estilo Linktree institucional.
4. `assets/css/goldman.css` — Design System unificado das 4 páginas principais.
5. `assets/js/main.js` — Script compartilhado de acessibilidade (menu/FAQ) e rastreamento de conversão.
6. `assets/images/logo-goldman.webp` e `assets/images/logo-goldman-160.webp` — Versões WebP otimizadas do logotipo original.
7. `assets/images/mesa1-640.webp` — Versão responsiva 640w da foto real de Ourinhos.
8. `assets/images/escritorio-botucatu.webp`, `assets/images/escritorio-botucatu-640.webp` e `botucatu/assets/escritorio-botucatu.webp` — Versões WebP otimizadas da foto real do escritório de Botucatu.
9. `assets/images/fachada-botucatu-home-trade.webp`, `assets/images/fachada-botucatu-home-trade-640.webp` e `botucatu/assets/fachada-botucatu-home-trade.webp` — Versões WebP otimizadas da foto real do prédio Botucatu Home Trade Center.
10. `assets/images/og-goldman-metais.jpg` e `assets/images/og-goldman-metais.webp` — Imagem oficial `1200×630` para Open Graph e Twitter Cards.
11. `robots.txt` — Arquivo de controle de crawlers na raiz.
12. `sitemap.xml` — Sitemap oficial com as URLs canônicas de produção.
13. `documentation/promptHistory.md` e `documentation/plano-expansao-goldman-metais.md` — Documentação técnica e histórico de sessão.
14. `README.md` e `RELATORIO_IMPLEMENTACAO.md` — Documentação executiva e relatório final.

---

## 4. Arquivos Modificados

1. `index.html` — Transformado em página institucional multi-unidades (Ourinhos e Botucatu), preservando conteúdo de alto valor, adicionando vitrine visual das duas unidades, seção de materiais comprados (ouro e prata), tabela de pureza, passo a passo, simulador, depoimentos, FAQ GEO/AEO e Schema.org `Organization` + `subOrganization` + `WebSite` + `WebPage` + `FAQPage`.
2. `simulador/index.html` — Adicionado link de salto de acessibilidade (`#main-content`), link de retorno relativo (`../`) e assinatura institucional padronizada no rodapé.
3. `vender-ouro-em-ourinhos/index.html` — Corrigido link interno quebrado (`../comprar-ouro/` substituído por links para `../ourinhos/`, `../botucatu/` e `../simulador/`), adicionado link de acessibilidade (`#main-content`), atualizado link de WhatsApp e assinatura institucional padronizada no rodapé.

*(Os arquivos `CNAME`, `index-antigo/index.html`, `teste-lp-nova/index.html` e os PNGs originais em `botucatu/assets/` foram preservados sem qualquer alteração).*

---

## 5. Melhorias Realizadas

- **Expansão Multi-Unidades sem Perda de Autoridade:** A página principal (`/`) agora apresenta a Goldman Metais como organização regional em Ourinhos e Botucatu, mantendo menções expressas ao Mercadão Municipal de Ourinhos e distribuindo autoridade via links internos contextuais e `subOrganization` no JSON-LD para `/ourinhos/` e `/botucatu/`.
- **Inclusão Estratégica da Compra de Prata:** Todas as páginas comerciais (`/`, `/ourinhos/`, `/botucatu/`) e a página `/bio/` agora comunicam claramente a **compra de ouro e prata** (incluindo prata 925 e 950).
- **Diferenciação Real de Conteúdo Local:** `/ourinhos/` trabalha o contexto do **Mercadão Municipal de Ourinhos (Rua Paulo Sá, 657, Loja 44)** e municípios vizinhos do Vale do Paranapanema/Norte Pioneiro, enquanto `/botucatu/` destaca a estrutura corporativa privativa da **Sala 301 do Botucatu Home Trade Center (Avenida Doutor Vital Brasil, 1060)** e municípios da região da Cuesta/Polo Cuesta.

---

## 6. Estratégias de SEO Técnico

| Página | URL Canônica | Title (`55-68` caracteres) | Meta Robots | H1 Principal Único |
| :--- | :--- | :--- | :--- | :--- |
| **Home (`/`)** | `https://goldmanmetais.com.br/` | `Goldman Metais \| Compra de Ouro e Prata em Ourinhos e Botucatu` | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` | `Compra de Ouro e Prata em Ourinhos, Botucatu e Região com Segurança` |
| **Ourinhos (`/ourinhos/`)** | `https://goldmanmetais.com.br/ourinhos/` | `Compra de Ouro e Prata em Ourinhos \| Avaliação Gratuita \| Goldman Metais` | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` | `Compra de Ouro e Prata em Ourinhos com Pagamento Imediato` |
| **Botucatu (`/botucatu/`)** | `https://goldmanmetais.com.br/botucatu/` | `Compra de Ouro e Prata em Botucatu \| Avaliação Gratuita \| Goldman Metais` | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` | `Compra de Ouro e Prata em Botucatu com Pagamento Imediato` |
| **Bio (`/bio/`)** | `https://goldmanmetais.com.br/bio/` | `Goldman Metais \| Links Oficiais e Canais de Atendimento` | `index, follow` | `Goldman Metais` |

- **Prevenção de Canibalização:** A Home (`/`) foca na marca institucional e buscas regionais combinadas; `/ourinhos/` foca exclusivamente na intenção transacional local de Ourinhos; `/botucatu/` foca exclusivamente na intenção transacional local de Botucatu; `/bio/` foca em navegação rápida de marca/redes sociais.
- **Substituição de Placeholders Quebrados:** O antigo `via.placeholder.com` no Open Graph foi substituído por imagens reais hospedadas no próprio domínio (`og-goldman-metais.jpg`, `mesa1.webp` e `escritorio-botucatu.webp`).

---

## 7. Estratégias de SEO Local

- **Consistência de NAP (Name, Address, Phone):**
  - **Empresa:** Goldman Metais
  - **WhatsApp / Telefone:** `(14) 99769-2967` (`+55-14-99769-2967`)
  - **Unidade Ourinhos:** `Rua Paulo Sá, 657, Loja 44, Mercadão Municipal de Ourinhos — Ourinhos/SP` (CEP `19900-000`)
  - **Unidade Botucatu:** `Avenida Doutor Vital Brasil, 1060, Sala 301, Botucatu Home Trade Center — Botucatu/SP`
- **Entidades Independentes Conectadas:** Cada unidade possui seu próprio `@id` (`https://goldmanmetais.com.br/ourinhos/#localbusiness` e `https://goldmanmetais.com.br/botucatu/#localbusiness`) vinculado via `parentOrganization` à organização principal (`https://goldmanmetais.com.br/#organization`).
- **Conformidade com Diretrizes do Google Search Central:** O bloco `AggregateRating` estático foi removido do JSON-LD para evitar penalizações manuais por *self-serving reviews* em `LocalBusiness`, mantendo os depoimentos visuais reais no HTML.

---

## 8. Estratégias de GEO e AEO (Otimização para Mecanismos de IA)

Para maximizar citações e respostas precisas em **Google AI Overviews, Google AI Mode, ChatGPT Search, Gemini, Perplexity e Microsoft Copilot**:

1. **Pares Pergunta-Resposta Fatuais e Auto-Contidos:** As seções de FAQ em `/`, `/ourinhos/` e `/botucatu/` respondem diretamente às perguntas mais frequentes com endereço completo, nome da empresa, ponto de referência e número de WhatsApp no primeiro período da resposta.
2. **HTML 100% Acessível no DOM Inicial:** Todo o conteúdo textual das respostas do FAQ está presente diretamente no HTML estático (sem depender de requisições assíncronas ou renderização client-side).
3. **Alinhamento Visível ↔ JSON-LD:** Os blocos `FAQPage` em JSON-LD refletem exatamente as perguntas e respostas visíveis na interface.
4. **Configuração de `robots.txt` para Crawlers de Busca e IA:** Liberado explicitamente o acesso para `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot` e `Applebot`, bloqueando apenas os diretórios internos de backup (`/index-antigo/` e `/teste-lp-nova/`).
5. **Pontuação na Auditoria Automatizada de GEO (`geo_checker.py`):**
   - `index.html`: **100%**
   - `ourinhos/index.html`: **100%**
   - `botucatu/index.html`: **100%**
   - `bio/index.html`: **93%**

---

## 9. Palavras-Chave Estratégicas por Página

### 9.1 Página Principal (`/`)
- Goldman Metais;
- Compra de ouro e prata em Ourinhos e Botucatu;
- Avaliação de ouro gratuita;
- Vender ouro com pagamento imediato;
- Compra de joias de ouro e prata no interior de SP.

### 9.2 Unidade Ourinhos (`/ourinhos/`)
- Compro ouro em Ourinhos;
- Compra de ouro em Ourinhos;
- Onde vender ouro em Ourinhos;
- Vender joias de ouro em Ourinhos;
- Avaliação de ouro em Ourinhos;
- Compra de prata em Ourinhos;
- Compra de alianças de ouro em Ourinhos;
- Compra de ouro usado em Ourinhos;
- Compra de ouro quebrado em Ourinhos;
- Mercadão Municipal de Ourinhos Loja 44.

### 9.3 Unidade Botucatu (`/botucatu/`)
- Compro ouro em Botucatu;
- Compra de ouro em Botucatu;
- Onde vender ouro em Botucatu;
- Vender joias de ouro em Botucatu;
- Avaliação de ouro em Botucatu;
- Compra de prata em Botucatu;
- Compra de alianças em Botucatu;
- Compra de ouro usado em Botucatu;
- Compra de ouro quebrado em Botucatu;
- Botucatu Home Trade Center Sala 301.

### 9.4 Página da Bio (`/bio/`)
- Goldman Metais links oficiais;
- WhatsApp Goldman Metais;
- Contato Goldman Metais Ourinhos e Botucatu.

---

## 10. Dados Estruturados Implementados (Schema.org JSON-LD)

- **Em `/` (`index.html`):**
  - `Organization` (`@id: https://goldmanmetais.com.br/#organization`) com `subOrganization` apontando para as duas unidades `LocalBusiness`;
  - `WebSite` (`@id: https://goldmanmetais.com.br/#website`);
  - `WebPage` (`@id: https://goldmanmetais.com.br/#webpage`);
  - `FAQPage` (`@id: https://goldmanmetais.com.br/#faq`, 8 perguntas e respostas).
- **Em `/ourinhos/` (`ourinhos/index.html`):**
  - `BreadcrumbList` (`Início` → `Unidade Ourinhos`);
  - `LocalBusiness` (`@id: https://goldmanmetais.com.br/ourinhos/#localbusiness`) com `parentOrganization`, `PostalAddress`, `GeoCoordinates`, `OpeningHoursSpecification`, `hasMap` e `areaServed`;
  - `WebPage` (`@id: https://goldmanmetais.com.br/ourinhos/#webpage`);
  - `FAQPage` (`@id: https://goldmanmetais.com.br/ourinhos/#faq`, 6 perguntas e respostas locais).
- **Em `/botucatu/` (`botucatu/index.html`):**
  - `BreadcrumbList` (`Início` → `Unidade Botucatu`);
  - `LocalBusiness` (`@id: https://goldmanmetais.com.br/botucatu/#localbusiness`) com `parentOrganization`, `PostalAddress`, fotos reais, `hasMap` e `areaServed`;
  - `WebPage` (`@id: https://goldmanmetais.com.br/botucatu/#webpage`);
  - `FAQPage` (`@id: https://goldmanmetais.com.br/botucatu/#faq`, 6 perguntas e respostas locais).
- **Em `/bio/` (`bio/index.html`):**
  - `ContactPage` (`@id: https://goldmanmetais.com.br/bio/#webpage`) vinculada à entidade `Organization`.

---

## 11. Melhorias de Performance e Acessibilidade

### 11.1 Compressão e Otimização de Imagens (WebP + `srcset`)
| Arquivo Original | Tamanho Original | Versão WebP Principal | Versão WebP Mobile (`640w`) | Redução |
| :--- | :--- | :--- | :--- | :--- |
| `Centro Comercial Botucatu Home Trade.png` | 2.329,5 KB | `108,3 KB` (`1000×1000`) | `48,2 KB` (`640×640`) | **-95,4% a -97,9%** |
| `escritorio-botucatu.png` | 2.254,9 KB | `81,3 KB` (`1000×1000`) | `35,1 KB` (`640×640`) | **-96,4% a -98,4%** |
| `logo-goldman-png.png` | 69,3 KB | `9,0 KB` (`405×405`) | `2,9 KB` (`160×160`) | **-87,0% a -95,8%** |
| `mesa1.webp` | 46,2 KB | `46,2 KB` (`1280×960`) | `17,2 KB` (`640×480`) | **-62,8% no mobile** |

### 11.2 Core Web Vitals & Acessibilidade (WCAG 2.2 AA)
- **Prevenção de CLS (Cumulative Layout Shift):** Todas as tags `<img>` possuem atributos explícitos `width` e `height` e proporções definidas via CSS.
- **Otimização de LCP (Largest Contentful Paint):** Uso de `<link rel="preload" as="image">` e `fetchpriority="high"` na imagem principal de cada página, com `srcset` e `sizes` responsivos.
- **Otimização de INP:** JavaScript mínimo (`4,5 KB` sem dependências externas), carregado com atributo `defer` e delegação única de eventos no `document.body`.
- **Acessibilidade WCAG 2.2 AA:**
  - Link `Pular para o conteúdo principal` (`href="#main-content"`) em todas as páginas ativas;
  - Contraste aprimorado para textos secundários (`#D0D0D0` e `#A8A8A8` sobre `#0F0F0F`);
  - Estados `:focus-visible` dourados de alto contraste (`2px solid #D4AF37`);
  - Atributos `aria-expanded`, `aria-controls` e `aria-current="page"` na navegação e acordeões;
  - Suporte integral a `@media (prefers-reduced-motion: reduce)`.

---

## 12. Melhorias de Conversão e Rastreamento (WhatsApp & Eventos)

### 12.1 Mensagens Predefinidas de WhatsApp por Página
Conforme definido para rastreamento simples e direto da origem do contato:

| Página | Mensagem Decodificada | URL Codificada Aplicada |
| :--- | :--- | :--- |
| **Página Principal (`/`)** | `Oi, vim pelo site e gostaria de uma avaliação.` | `https://wa.me/5514997692967?text=Oi%2C%20vim%20pelo%20site%20e%20gostaria%20de%20uma%20avalia%C3%A7%C3%A3o.` |
| **Ourinhos (`/ourinhos/`)** | `Oi, vim pelo site de Ourinhos e gostaria de uma avaliação.` | `https://wa.me/5514997692967?text=Oi%2C%20vim%20pelo%20site%20de%20Ourinhos%20e%20gostaria%20de%20uma%20avalia%C3%A7%C3%A3o.` |
| **Botucatu (`/botucatu/`)** | `Oi, vim pelo site de Botucatu e gostaria de uma avaliação.` | `https://wa.me/5514997692967?text=Oi%2C%20vim%20pelo%20site%20de%20Botucatu%20e%20gostaria%20de%20uma%20avalia%C3%A7%C3%A3o.` |
| **Bio (`/bio/`)** | `Oi, vim pelo site da bio e gostaria de informações.` | `https://wa.me/5514997692967?text=Oi%2C%20vim%20pelo%20site%20da%20bio%20e%20gostaria%20de%20informa%C3%A7%C3%B5es.` |

### 12.2 Camada de Eventos de Rastreamento (`assets/js/main.js`)
Como o site original não continha tags de Google Analytics, Google Tag Manager ou Meta Pixel instaladas, não foram inventados IDs fictícios. Em vez disso, foi implementada uma camada universal de rastreamento via atributos `data-track`, `data-unit` e `data-cta-location` que dispara automaticamente para `window.dataLayer` (GTM), `window.gtag` (GA4) e `window.fbq` (Meta Pixel) os seguintes eventos sem duplicação:
- `whatsapp_click`
- `location_click`
- `unit_select`
- `social_click`
- `phone_click`

---

## 13. Integrações Preservadas

- **Domínio Customizado GitHub Pages (`CNAME`):** `goldmanmetais.com.br` preservado intacto.
- **Simulador de Ouro 18k (`/simulador/`):** Mantido funcional e integrado aos CTAs da Home, de Ourinhos e de Botucatu.
- **Landing Page `/vender-ouro-em-ourinhos/`:** Mantida ativa para preservar qualquer backlink ou indexação histórica, com links internos atualizados para as novas páginas.
- **Diretórios de Backup (`/index-antigo/` e `/teste-lp-nova/`):** Mantidos intactos no repositório e bloqueados no `robots.txt` para evitar indexação duplicada.

---

## 14. Resultados Reais dos Testes Executados

### 14.1 Testes Automatizados Executados e Aprovados
1. **SEO Checker (`seo_checker.py`):** **PASS (100%)** — `0` problemas encontrados nos 8 arquivos HTML do projeto.
2. **GEO Checker (`geo_checker.py`):** **PASS** — `100%` em `/index.html`, `100%` em `/ourinhos/index.html`, `100%` em `/botucatu/index.html` e `93%` em `/bio/index.html`.
3. **Security Scan (`security_scan.py`):** **PASS (`[OK] SECURE`)** — `0` vulnerabilidades, `0` segredos expostos, `0` padrões perigosos.
4. **Lint & Schema Validation (`checklist.py`):** **PASS** em P0 Security, P1 Lint Check, P1 Type Coverage, P2 Schema Validation, P3 Test Runner, P4 UX Audit e P5 SEO Check.
5. **Accessibility Static Audit (`accessibility_checker.py`):** **PASS (0 problemas)** nas 6 páginas ativas (`/index.html`, `/ourinhos/index.html`, `/botucatu/index.html`, `/bio/index.html`, `/simulador/index.html` e `/vender-ouro-em-ourinhos/index.html`). *(Nota: as 2 únicas ocorrências reportadas na varredura global referem-se aos arquivos históricos de backup `index-antigo/index.html` e `teste-lp-nova/index.html`, que não foram modificados para respeitar a diretriz de não sobrescrever arquivos não relacionados).*
6. **Validador Técnico Customizado (HTML, JSON-LD, Links, Imagens, WhatsApp e Sitemap):** **PASS (100%)** — Validou sintaxe JSON-LD, unicidade de Titles/Descriptions/Canonicals, hierarquia de H1 único, existência física de 100% das imagens e links internos, codificação exata das mensagens de WhatsApp por página e validade XML do `sitemap.xml`.
7. **Teste de Servidor HTTP Local (`http://localhost:8765`):** **PASS (21/21 endpoints com HTTP 200 OK)** — Todas as páginas HTML, folha de estilo CSS, script JS, imagens WebP/PNG/JPG, `robots.txt` e `sitemap.xml` responderam com `HTTP 200 OK` e `Content-Type` correto.

### 14.2 Testes Não Executados no Ambiente Local (Limitação de Ferramentas do Ambiente)
Em conformidade com as Seções 12 e 19 (*"Não declare métricas como atingidas sem executar os respectivos testes"* / *"registrando explicitamente quaisquer testes que não puderam ser executados"*):
- **Inspeção via Chrome DevTools MCP / Medição Lighthouse Real (LCP/INP/CLS em navegador):** O servidor MCP `chrome_devtools` e os binários `google-chrome` / `chromium` / `lighthouse` não estavam instalados ou conectados na sessão local do sistema operacional. Por isso, a verificação de rede e DOM foi realizada via servidor HTTP local Python + analisadores estáticos AST/DOM, devendo a medição do Lighthouse / PageSpeed Insights ser executada no ambiente de staging/produção após o deploy.

---

## 15. Riscos Identificados e Medidas de Mitigação

| Risco Identificado | Medida de Mitigação Adotada |
| :--- | :--- |
| **Perda de posicionamento orgânico para buscas de Ourinhos na Home (`/`)** | A Home (`/`) manteve menções explícitas a Ourinhos, ao Mercadão Municipal de Ourinhos (Loja 44), à fotografia real da unidade e ao endereço completo, além de transferir autoridade semântica via links contextuais e `subOrganization` para `/ourinhos/`. |
| **Canibalização entre `/`, `/ourinhos/` e `/botucatu/`** | Diferenciação clara de `<title>`, `H1`, `<link rel="canonical">`, textos locais e entidades `LocalBusiness` com `@id` distintos por cidade. |
| **Indexação indevida de pastas antigas de teste (`/index-antigo/` e `/teste-lp-nova/`)** | Adicionado `Disallow: /index-antigo/` e `Disallow: /teste-lp-nova/` no `robots.txt` e exclusão dessas pastas do `sitemap.xml`. |
| **Penalização de dados estruturados por `AggregateRating` estático** | Removido o bloco `AggregateRating` hardcoded do JSON-LD em todas as páginas novas/atualizadas, seguindo as diretrizes oficiais do Google Search Central. |

---

## 16. Pendências Documentadas (Informações Não Confirmadas)

Para cumprir rigorosamente a Seção 10 (*"Não invente coordenadas, horários, avaliações, depoimentos, CEPs, certificações ou informações comerciais não verificadas. Caso alguma informação esteja ausente, documente a pendência"*):

1. **CEP exato da Unidade Botucatu:** A Avenida Doutor Vital Brasil, 1060 (Botucatu Home Trade Center) não teve o CEP informado nas especificações oficiais. Assim que confirmado pelo cliente, pode ser adicionado ao bloco `PostalAddress` em `botucatu/index.html` e `index.html`.
2. **Horário de funcionamento específico da Unidade Botucatu:** Enquanto Ourinhos já possuía horário confirmado no código original (`Segunda a Sábado, das 9h às 18h`), o horário específico da Sala 301 em Botucatu não foi especificado no briefing. A página de Botucatu informa atendimento comercial presencial com suporte/agendamento via WhatsApp `(14) 99769-2967`. Quando confirmado, o bloco `openingHoursSpecification` pode ser incluído no JSON-LD de `/botucatu/`.
3. **Coordenadas geográficas exatas (`latitude`/`longitude`) e link curto do Google Perfil da Empresa de Botucatu:** Não foram inventadas coordenadas para Botucatu; o mapa e botão de rota utilizam a consulta oficial pelo endereço completo (`Avenida Doutor Vital Brasil, 1060, Sala 301, Botucatu Home Trade Center, Botucatu - SP`). Quando o perfil do Google Business Profile de Botucatu tiver link curto próprio, basta substituir a URL nos botões de rota.
4. **IDs de Google Tag Manager (GTM), Google Analytics 4 (GA4) e Meta Pixel:** A camada de eventos (`window.dataLayer`) já está ativa em `/assets/js/main.js`. Caso o cliente possua container GTM (`GTM-XXXXXXX`), ID GA4 (`G-XXXXXXXXXX`) ou Meta Pixel, basta inserir o snippet oficial no `<head>`.

---

## 17. Recomendações e Checklist Pós-Publicação

Após revisar em ambiente de teste e publicar em produção (`https://goldmanmetais.com.br/`):

- [ ] **1. Google Search Console — Envio do Sitemap:** Acessar a propriedade `goldmanmetais.com.br` no Google Search Console e submeter `https://goldmanmetais.com.br/sitemap.xml`.
- [ ] **2. Solicitação de Indexação Manual (Inspeção de URL):** Solicitar indexação prioritária para:
  - `https://goldmanmetais.com.br/`
  - `https://goldmanmetais.com.br/ourinhos/`
  - `https://goldmanmetais.com.br/botucatu/`
  - `https://goldmanmetais.com.br/bio/`
- [ ] **3. Validação de Dados Estruturados:** Testar as 4 URLs na ferramenta oficial **Google Rich Results Test** (`https://search.google.com/test/rich-results`) e no **Schema Markup Validator** (`https://validator.schema.org/`).
- [ ] **4. Medição no PageSpeed Insights / Lighthouse em Produção:** Executar o teste em `https://pagespeed.web.dev/` para as URLs de produção (Mobile e Desktop) e registrar os indicadores de Core Web Vitals (LCP, INP e CLS).
- [ ] **5. Google Perfil da Empresa (Google Business Profile):**
  - No perfil da unidade de **Ourinhos**, apontar o link do site para `https://goldmanmetais.com.br/ourinhos/` (ou manter `/` com link secundário para `/ourinhos/`);
  - No perfil da unidade de **Botucatu**, apontar o link do site para `https://goldmanmetais.com.br/botucatu/`;
  - Na bio do **Instagram** (`@goldmanmetais`) e do **Facebook**, atualizar o link para `https://goldmanmetais.com.br/bio/`.
- [ ] **6. Monitoramento de Posições Orgânicas:** Acompanhar semanalmente no Google Search Console (Relatório de Desempenho filtrando por página e consulta) as impressões e cliques para termos de Ourinhos e Botucatu.

---

## 18. Procedimento de Rollback

Caso seja necessário reverter o site ao estado exatamente anterior à expansão:

1. **Reversão do `index.html` e páginas modificadas via Git:**
   ```bash
   git checkout HEAD -- index.html simulador/index.html vender-ouro-em-ourinhos/index.html
   ```
2. **Remoção dos novos arquivos criados na expansão:**
   ```bash
   rm -rf bio/ assets/css/ assets/js/ robots.txt sitemap.xml
   rm -f ourinhos/index.html botucatu/index.html
   rm -f assets/images/escritorio-botucatu*.webp assets/images/fachada-botucatu-home-trade*.webp assets/images/logo-goldman*.webp assets/images/mesa1-640.webp assets/images/og-goldman-metais.*
   rm -f botucatu/assets/*.webp
   ```
3. **Verificação de integridade pós-rollback:**
   ```bash
   git status
   ```
   O repositório retornará instantaneamente ao commit `ecaed8c` original, sem perda de nenhum arquivo ou histórico.


---

## 19. Refinamentos Visuais e de Conteúdo Aplicados

1. **Botão Flutuante Direito Exclusivo para WhatsApp:** Removido o botão flutuante do Instagram do canto inferior direito nas páginas comerciais (`index.html`, `ourinhos/index.html`, `botucatu/index.html` e `vender-ouro-em-ourinhos/index.html`), mantendo apenas o botão flutuante do WhatsApp.
2. **Enquadramento 1:1 Quadrado da Foto do Escritório de Ourinhos:** Gerada versão quadrada `1:1` (`assets/images/mesa1-1x1.webp` em `1000×1000` e `assets/images/mesa1-1x1-640.webp` em `640×640`) e ajustados os containers `.unit-card-media`, `.shop-photo img` e `.photo-card img` em `assets/css/goldman.css` para `aspect-ratio: 1 / 1`, exibindo integralmente a bancada e o letreiro `GOLDMAN METAIS` na parede sem cortes.
3. **Atualização das 9 Cidades Mais Próximas por Unidade (Apenas os Nomes):**
   - **Ourinhos:** Canitar, Chavantes, Salto Grande, Jacarezinho, Ipaussu, Cambará, Ribeirão do Sul, Santa Cruz do Rio Pardo e Ibirarema.
   - **Botucatu:** São Manuel, Pardinho, Itatinga, Pratânia, Areiópolis, Bofete, Anhembi, Igaraçu do Tietê e Lençóis Paulista.
4. **Substituição de "Ouro Odontológico":** Substituído por **Joias Antigas e Relógios** (*Relógios de ouro, broches, abotoaduras e joias de família de diferentes épocas e quilates*) nos cards, listas e FAQs/JSON-LD.
5. **Alinhamento do Botão de WhatsApp no Cabeçalho Desktop e Remoção do Breadcrumb Visual:** Centralizado o botão `.header-cta` (`white-space: nowrap; justify-content: center;`) com ícone + texto `WhatsApp` e removida a barra visual de breadcrumb abaixo da logo em `/ourinhos/` e `/botucatu/` (mantendo o `BreadcrumbList` apenas no JSON-LD para os buscadores).
6. **Remoção de Repetição do Nome da Empresa no Selo do Hero:** Os selos superiores de `/ourinhos/` e `/botucatu/` agora exibem diretamente o endereço da unidade (`Rua Paulo Sá, 657, Loja 44 · Mercadão Municipal de Ourinhos` e `Av. Dr. Vital Brasil, 1060, Sala 301 · Botucatu Home Trade Center`).
7. **Preservação Integral da Página `/bio/`:** Mantida sem alterações conforme aprovado.
