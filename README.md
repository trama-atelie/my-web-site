<div align="center">

# URDUME — Ateliê de Software

**Feito à mão. Preço de gente.**

Sites, sistemas e automações sob medida a partir de **R$ 490**, em **12x sem juros**, com preço fechado antes de começar, código 100% seu e 7 dias de garantia.

</div>

---

## Sobre o projeto

Este repositório contém o site institucional e interativo da **URDUME — Ateliê de Software**, desenvolvido sem dependências pesadas de runtime (HTML5, CSS3 e JavaScript puro) para máxima performance, acessibilidade e deploy imediato na **Vercel**.

### Funcionalidades principais

- **Hero com malha têxtil interativa (`<canvas>`)**: fios animados que reagem ao movimento e cliques do ponteiro (com suporte a `prefers-reduced-motion`).
- **Tabela de Preços & Simulador de Bolso**: controle deslizante de teto mensal que carimba em tempo real quais peças cabem no orçamento (`Retalho`, `Primeiro Ponto`, `Ponto Firme`, `Peça Inteira` e `Clube Urdume`).
- **Configurador de Peça ao Vivo**: cálculo instantâneo de valor (à vista com 5% off, 12x sem juros ou entrada + 10x), prazo estimado, cópia da ficha técnica e envio direto para WhatsApp ou formulário.
- **Método & Comparativo**: acordeão com os 5 pilares da oficina e tabela comparativa transparente.
- **Projeto da casa (Case)**: seção `#clientes` dedicada ao **Urdu ID** (ponto eletrônico com mapa facial no aparelho, cerca virtual e hora do servidor), com modal acessível, métricas e pré-carregamento de medidas no configurador. Os antigos cases fictícios foram removidos.
- **Laboratório da Marca (Brand Lab)**: prancheta interativa para testar versões do logo (`Horizontal`, `Empilhada`, `Símbolo`, `Wordmark`), paletas, espessura do fio, grade de construção, respiro e exportação direta em **SVG** ou **PNG (1600px)**.
- **Formulário de Pedido**: validação em tempo real, geração de protocolo e fallback para e-mail.

### URDUME · Moldes (`moldes.html`)

Página separada com a biblioteca interativa de **16 estilos visuais × 14 tipos de negócio** (224 combinações), usando os mesmos tokens suavizados do site:

- **Catálogo de moldes**: prévias ao vivo de cada estilo já vestidas com um negócio diferente, filtro por tipo (populares ou alternativos) e por personalidade, busca textual e ordenação (relevância, mais pedidos, menor preço, mais rápido), além da ficha completa em modal.
- **Laboratório de adaptação**: troque estilo, ramo, nome, frase, domínio, cores, tema (claro/escuro), expressão, respiro, escala tipográfica, textura, blocos de conteúdo, integrações, textos e aula gravada — com prévia ao vivo em desktop/tablet/celular, modo **desfile** (tour automático pelos estilos), ficha de investimento e prazo em tempo real, desfazer/restaurar e versões salvas em `localStorage`.
- **Prova lado a lado**: o mesmo negócio em três estilos diferentes (Bruto, Ateliê e Terminal).
- **Brief e pedido**: brief copiável, download em `.json`, link direto para WhatsApp e modal de pedido com validação, protocolo e mensagem pronta.
- **Hero com malha têxtil em `<canvas>`** e detalhes de interface (relógio BRT, barra de progresso de leitura, acordeão de perguntas, menu mobile e botão voltar ao topo).

---

## Estrutura do repositório

```text
my-web-site/
├── index.html          # Home institucional e símbolos SVG da marca
├── moldes.html         # URDUME · Moldes: biblioteca de estilos, laboratório e pedido
├── styles/
│   ├── main.css        # Design system, tokens, layout responsivo e animações
│   └── moldes.css      # Estilos da página de moldes e prévias dos 16 estilos
├── scripts/
│   ├── main.js         # Canvas interativo, configurador, Brand Lab e UI
│   └── moldes.js       # Catálogo, laboratório ao vivo, brief, versões e canvas
├── vercel.json         # Configuração de URLs limpas, cache e headers na Vercel
├── .gitignore
└── README.md
```

---

## Identidade Visual

| Token | Cor | Hex |
| :--- | :--- | :--- |
| Tinta (`--ink`) | Fundo principal | `#141612` |
| Tinta 2 (`--ink2`) | Superfícies escuras | `#1C1F19` |
| Papel (`--paper`) | Superfície clara | `#EFECE4` |
| Papel 2 (`--paper2`) | Superfície clara alternada | `#E4DFD3` |
| Ácido (`--acid`) | Destaque principal | `#A3B86C` |
| Ácido fundo (`--acid-deep`) | Destaque em texto claro | `#7A9442` |
| Sinal (`--signal`) | Acentos e alertas | `#D96B43` |
| Azul (`--blue`) | Apoio e contraste | `#4E67C8` |
| Azul claro (`--blue-soft`) | Apoio em fundo escuro | `#8599E0` |
| Âmbar (`--amber`) | Detalhes e etiquetas | `#D99B38` |

Tipografia: **Syne** (títulos), **Space Grotesk** (texto corrido) e **Space Mono** (etiquetas e dados técnicos). A página de moldes também carrega **DM Serif Display** para os estilos serifados (Ateliê, Jardim e Revista).

---

## Rodando localmente

Como o projeto é estático, basta servir a pasta raiz com qualquer servidor HTTP local:

```bash
# Usando Node.js (npx)
npx serve .

# Ou usando Python
python -m http.server 3000
```

Depois, acesse `http://localhost:3000`.

---

## Deploy na Vercel

1. Conecte este repositório na [Vercel](https://vercel.com) ou use a CLI:
   ```bash
   npx vercel
   ```
2. Não há etapa de build (`Build Command` vazio, `Output Directory` = `.`).
3. O arquivo `vercel.json` já configura `cleanUrls`, revalidação de cache para `/styles/*` e `/scripts/*` e headers de segurança básicos.

---

<div align="center">
  <sub>© 2026 URDUME — Ateliê de Software · São Paulo — BR</sub>
</div>
