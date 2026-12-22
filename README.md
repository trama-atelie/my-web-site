<div align="center">

# TRAMA — Ateliê de Software

**Linha Popular · Feito à mão. Preço de gente.**

Sites, sistemas e automações sob medida a partir de **R$ 490**, em **12x sem juros**, com preço fechado antes de começar, código 100% seu e 7 dias de garantia.

</div>

---

## Sobre o projeto

Este repositório contém o site institucional e interativo da **TRAMA — Ateliê de Software (Linha Popular)**, desenvolvido sem dependências pesadas de runtime (HTML5, CSS3 e JavaScript puro) para máxima performance, acessibilidade e deploy imediato na **Vercel**.

### Funcionalidades principais

- **Hero com Trama Interativa (`<canvas>`)**: malha têxtil animada que reage ao movimento e cliques do ponteiro (com suporte a `prefers-reduced-motion`).
- **Tabela de Preços & Simulador de Bolso**: controle deslizante de teto mensal que carimba em tempo real quais peças cabem no orçamento (`Retalho`, `Primeiro Ponto`, `Ponto Firme`, `Peça Inteira` e `Clube da Trama`).
- **Configurador de Peça ao Vivo**: cálculo instantâneo de valor (à vista com 5% off, 12x sem juros ou entrada + 10x), prazo estimado, cópia da ficha técnica e envio direto para WhatsApp ou formulário.
- **Método & Comparativo**: acordeão com os 5 pilares da oficina e tabela comparativa transparente.
- **Histórias de Clientes (Cases)**: modal acessível com métricas reais e pré-carregamento de medidas no configurador.
- **Laboratório da Marca (Brand Lab)**: prancheta interativa para testar versões do logo (`Horizontal`, `Empilhada`, `Símbolo`, `Wordmark`), paletas, espessura do fio, grade de construção, respiro e exportação direta em **SVG** ou **PNG (1600px)**.
- **Formulário de Pedido**: validação em tempo real, geração de protocolo e fallback para e-mail.

---

## Estrutura do repositório

```text
my-web-site/
├── index.html          # Estrutura semântica e símbolos SVG da marca
├── styles/
│   └── main.css        # Design system, tokens, layout responsivo e animações
├── scripts/
│   └── main.js         # Canvas interativo, configurador, Brand Lab e UI
├── vercel.json         # Configuração de URLs limpas, cache e headers na Vercel
├── .gitignore
└── README.md
```

---

## Identidade Visual

| Token | Cor | Hex |
| :--- | :--- | :--- |
| Tinta (`--ink`) | Fundo principal | `#0D0F0A` |
| Papel (`--paper`) | Superfície clara | `#EDE8DC` |
| Ácido (`--acid`) | Destaque principal | `#CCFF00` |
| Sinal (`--signal`) | Acentos e alertas | `#FF4D00` |
| Azul (`--blue`) | Apoio e contraste | `#3D5BFF` |

Tipografia: **Syne** (títulos), **Space Grotesk** (texto corrido) e **Space Mono** (etiquetas e dados técnicos).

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
3. O arquivo `vercel.json` já configura `cleanUrls`, cache imutável para `/styles/*` e `/scripts/*` e headers de segurança básicos.

---

<div align="center">
  <sub>© 2026 TRAMA — Ateliê de Software · São Paulo — BR</sub>
</div>
