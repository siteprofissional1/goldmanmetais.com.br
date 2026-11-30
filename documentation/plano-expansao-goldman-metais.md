# Plano Técnico de Expansão, SEO Local, GEO e Conversão — Goldman Metais

## 1. Registro de Linha de Base (Baseline Pré-Modificação — Seção 9)

Antes de modificar o `index.html` principal, registramos integralmente os metadados, headings, conteúdos e links existentes para garantir **preservação total de autoridade orgânica**:

### 1.1 Metadados Originais de `/` (`index.html`)
- **Title:** `Goldman Metais Preciosos | Compra e Venda de Ouro em Ourinhos`
- **Meta Description:** `Venda de Ouro em Ourinhos com total segurança e avaliação justa. Pagamento imediato. Localização segura no Mercadão Municipal. Avaliação 5 Estrelas.`
- **Meta Keywords:** `Ouro Ourinhos, Vender Ouro, Cotação Ouro, Mercadão Municipal, Compro Ouro, Joias Usadas`
- **Open Graph:**
  - `og:title`: `Goldman Metais | Avaliação de Ouro em Ourinhos`
  - `og:description`: `Negocie seu ouro com segurança, discrição e pagamento à vista. Localizado no Mercadão Municipal.`
  - `og:url`: `https://www.goldmanmetais.com.br`
  - `og:image`: `https://via.placeholder.com/1200x630/0F0F0F/D4AF37?text=Goldman+Metais` (⚠️ *Placeholder quebrado/genérico — será corrigido para imagem real do domínio*)
- **Canonical:** Ausente no `index.html` original (presente apenas em `/vender-ouro-em-ourinhos/`).
- **Schema.org original (`index.html`):** `@type: PawnShop`, endereço `Mercadão Municipal - Loja 44, Ourinhos/SP, CEP 19900-000`, geo `-22.9796236, -49.8694857`, telefone `+5514997692967`, horário `Monday-Saturday 09:00-18:00`.

### 1.2 Hierarquia de Headings e Conteúdos Originais de `/` (`index.html`)
- **H1:** `Compra e Venda de Ouro em Ourinhos com Segurança`
- **H2 (Seção Compramos por Peso):** `Compramos ouro com total transparência`
  - **H3:** `Simule agora, sem compromisso` (link para `https://goldmanmetais.com.br/simulador/`)
- **H3 (Cards de Autoridade):**
  - `Segurança Total`
  - `Pagamento Imediato`
  - `Avaliação 5 Estrelas`
- **H2 (Depoimentos):** `O que dizem nossos clientes` (8 depoimentos em carrossel contínuo)
- **H2 (Localização):** `Onde Estamos` (Iframe Google Maps Ourinhos + botão `https://maps.app.goo.gl/72jm43AqykKZLUMv7`)

### 1.3 Links e Integrações Originais Preservadas
- **Simulador de Ouro 18k:** `/simulador/` (`index.html` funcional com cálculo em tempo real).
- **Landing Page Semântica Existente:** `/vender-ouro-em-ourinhos/` (preservada para evitar perda de URL já indexada, com links internos atualizados para a nova estrutura).
- **Backups existentes no repositório:** `/index-antigo/` e `/teste-lp-nova/` (preservados intactos).
- **Redes Sociais e Mapas:**
  - Instagram oficial: `https://www.instagram.com/goldmanmetais/` e atalho `https://bit.ly/botaoinstanositegoldman`
  - Facebook oficial: `https://www.facebook.com/goldmanmetais/`
  - Google Maps Ourinhos: `https://maps.app.goo.gl/72jm43AqykKZLUMv7`
  - WhatsApp oficial: `(14) 99769-2967` (`https://wa.me/5514997692967`)

---

## 2. Nova Arquitetura de URLs e Arquivos

```text
goldmanmetais.com.br/
├── index.html                          # Página Institucional Principal (Ourinhos + Botucatu e região)
├── ourinhos/
│   └── index.html                      # Página Local Exclusiva — Unidade Ourinhos
├── botucatu/
│   └── index.html                      # Página Local Exclusiva — Unidade Botucatu
├── bio/
│   └── index.html                      # Página de Links (Linktree Institucional Mobile-First)
├── simulador/
│   └── index.html                      # Simulador de Venda de Ouro 18k (preservado e atualizado no rodapé)
├── vender-ouro-em-ourinhos/
│   └── index.html                      # LP existente preservada e integrada à malha de links internos
├── assets/
│   ├── css/
│   │   └── goldman.css                 # Design System compartilhado (Preto, Dourado, Branco, Responsivo, WCAG 2.2 AA)
│   ├── js/
│   │   └── main.js                     # FAQ acessível + Camada de rastreamento de conversão (dataLayer/gtag/fbq)
│   └── images/
│       ├── logo-goldman-png.png        # Logotipo oficial
│       ├── logo-goldman.webp           # Logotipo otimizado em WebP
│       ├── mesa1.webp                  # Foto real da bancada da Unidade Ourinhos
│       ├── escritorio-botucatu.webp    # Foto real otimizada do escritório da Unidade Botucatu
│       ├── fachada-botucatu-home-trade.webp # Foto real otimizada do prédio Botucatu Home Trade Center
│       └── og-goldman-metais.webp      # Imagem de compartilhamento Open Graph
├── robots.txt                          # Diretivas para buscadores e crawlers de recuperação de IA
├── sitemap.xml                         # URLs canônicas indexáveis de produção
└── RELATORIO_IMPLEMENTACAO.md          # Relatório técnico completo
```

---

## 3. Estratégia de SEO Técnico, SEO Local, GEO e AEO

| Página | URL Canônica | Title Estratégico | H1 Principal | Schema.org JSON-LD |
| :--- | :--- | :--- | :--- | :--- |
| **Home (`/`)** | `https://goldmanmetais.com.br/` | `Goldman Metais | Compra de Ouro e Prata em Ourinhos e Botucatu` | `Compra de Ouro e Prata em Ourinhos, Botucatu e Região com Segurança` | `Organization` (com `subOrganization` apontando para as 2 unidades), `WebSite`, `WebPage`, `FAQPage` |
| **Ourinhos (`/ourinhos/`)** | `https://goldmanmetais.com.br/ourinhos/` | `Compra de Ouro e Prata em Ourinhos | Avaliação Gratuita | Goldman Metais` | `Compra de Ouro e Prata em Ourinhos com Pagamento Imediato` | `LocalBusiness` (`@id: ...#ourinhos`, `parentOrganization`), `BreadcrumbList`, `WebPage`, `FAQPage` |
| **Botucatu (`/botucatu/`)** | `https://goldmanmetais.com.br/botucatu/` | `Compra de Ouro e Prata em Botucatu | Avaliação Gratuita | Goldman Metais` | `Compra de Ouro e Prata em Botucatu com Pagamento Imediato` | `LocalBusiness` (`@id: ...#botucatu`, `parentOrganization`), `BreadcrumbList`, `WebPage`, `FAQPage` |
| **Bio (`/bio/`)** | `https://goldmanmetais.com.br/bio/` | `Goldman Metais | Links Oficiais — Ourinhos e Botucatu` | `Goldman Metais` | `WebPage` (`ProfilePage`/`ContactPage`) + `Organization` |

---

## 4. Mensagens de WhatsApp Padronizadas e Eventos de Conversão

- **Home (`/`):** `Oi, vim pelo site e gostaria de uma avaliação.`
  - URL: `https://wa.me/5514997692967?text=Oi%2C%20vim%20pelo%20site%20e%20gostaria%20de%20uma%20avalia%C3%A7%C3%A3o.`
- **Ourinhos (`/ourinhos/`):** `Oi, vim pelo site de Ourinhos e gostaria de uma avaliação.`
  - URL: `https://wa.me/5514997692967?text=Oi%2C%20vim%20pelo%20site%20de%20Ourinhos%20e%20gostaria%20de%20uma%20avalia%C3%A7%C3%A3o.`
- **Botucatu (`/botucatu/`):** `Oi, vim pelo site de Botucatu e gostaria de uma avaliação.`
  - URL: `https://wa.me/5514997692967?text=Oi%2C%20vim%20pelo%20site%20de%20Botucatu%20e%20gostaria%20de%20uma%20avalia%C3%A7%C3%A3o.`
- **Bio (`/bio/`):** `Oi, vim pelo site da bio e gostaria de informações.`
  - URL: `https://wa.me/5514997692967?text=Oi%2C%20vim%20pelo%20site%20da%20bio%20e%20gostaria%20de%20informa%C3%A7%C3%B5es.`

### Eventos de Rastreamento (`assets/js/main.js`)
- `whatsapp_click` (parâmetros: `unit`, `page_path`, `cta_location`, `cta_label`)
- `location_click` (parâmetros: `unit`, `page_path`, `cta_location`, `destination`)
- `unit_select` (parâmetros: `unit`, `page_path`, `cta_location`)
- `social_click` (parâmetros: `network`, `page_path`, `cta_location`)
- `phone_click` (parâmetros: `unit`, `page_path`, `cta_location`)
