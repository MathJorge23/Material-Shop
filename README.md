# MetalCorte — Materiais sob medida para usinagem

Repositório criado para colocar em prática os conhecimentos adquiridos em cursos de Angular. O projeto é um site de vendas de materiais metálicos voltado para o setor de usinagem (aço carbono, inox 304, inox 316, bronze, alumínio etc.) em barras redondas, barras quadradas, tubos e chapas.

A ideia é cobrir o fluxo completo de compra: o cliente informa a medida da peça em milímetros, o preço é calculado na hora a partir do peso teórico, ele efetua o pagamento e recebe a ordem de compra do material.

**Estado atual:** hoje o site já calcula o preço com base nas medidas e funciona no navegador sem backend (dados salvos em `localStorage`). Pagamento e emissão de ordem de compra ainda não foram implementados — ver "Próximos passos" abaixo.

## 🛠️ Tecnologias

- Angular (standalone components)
- TypeScript
- SCSS

## 🚀 Como rodar

Pré-requisito: Node.js 18 ou superior (recomendado 20 LTS).

```bash
npm install
npm start
```

Acesse em `http://localhost:4200`.

Para gerar a versão de produção (arquivos estáticos, para subir em qualquer hospedagem: Vercel, Netlify, servidor próprio etc.):

```bash
npm run build
```

Os arquivos ficam em `dist/material-shop/browser`.

## 📁 Como está organizado

- `src/app/core/models` — os "tipos" do sistema: `Produto`, `Forma` (redondo, quadrado, tubo, chapa) e as medidas informadas pelo cliente
- `src/app/core/data/materiais.data.ts` — densidade (g/cm³) padrão de cada material, sugerida automaticamente no cadastro
- `src/app/core/services/precificacao.service.ts` — calcula volume, peso teórico e preço a partir das medidas
- `src/app/core/services/produto.service.ts` — cadastro (CRUD) de produtos, salvo em `localStorage`; já vem com 10 produtos de exemplo
- `src/app/core/services/orcamento.service.ts` — "carrinho" com os itens que o cliente for calculando e adicionando
- `src/app/features/catalogo` — páginas do cliente: lista de produtos e página de detalhe com a calculadora
- `src/app/features/orcamento` — página com o resumo do orçamento
- `src/app/features/admin` — cadastro de produtos (`/admin`, `/admin/novo`, `/admin/editar/:id`). Sem login por enquanto, é só uma URL — ver seção "Próximos passos"

## 🧮 Como o preço é calculado

Peso teórico = volume × densidade. O volume muda de acordo com a forma:

| Forma | Fórmula do volume |
|---|---|
| Barra redonda | π × (diâmetro / 2)² × comprimento |
| Barra quadrada | lado² × comprimento |
| Tubo | π × [ (Dext/2)² − (Dext/2 − espessura)² ] × comprimento |
| Chapa | espessura × largura × comprimento |

Preço = peso total (kg) × preço por kg cadastrado no produto.

Diâmetro, lado, espessura e largura são digitados em milímetros. O comprimento de barras e tubos é em metros (forma como costuma ser vendido); em chapas, comprimento e largura são em milímetros.

Densidades usadas como sugestão (podem ser editadas por produto):

| Material | Densidade |
|---|---|
| Aço Carbono | 7,85 g/cm³ |
| Inox 304 / Inox 316 | 8,0 g/cm³ |
| Bronze | 8,8 g/cm³ |
| Alumínio | 2,7 g/cm³ |
| Latão | 8,5 g/cm³ |
| Cobre | 8,96 g/cm³ |
| Ferro fundido | 7,2 g/cm³ |

## 🎨 Personalização visual

Cores, fontes e espaçamentos ficam centralizados em `src/styles.scss` (bloco `:root`), então dá pra trocar a identidade visual toda mexendo só ali.

## 🔜 Próximos passos (roadmap)

O objetivo final é fechar o ciclo: cálculo → pagamento → ordem de compra. Ainda faltam:

- **Checkout e pagamento** — a página de orçamento hoje só soma os itens; falta integrar um meio de pagamento (ex: Stripe, Mercado Pago, PagSeguro) para o cliente efetivamente pagar pelo material calculado
- **Emissão da ordem de compra** — após o pagamento confirmado, gerar automaticamente a ordem de compra (PDF ou registro no sistema) com as medidas, material e valores, e enviá-la ao cliente
- **Backend/API real** — os dados ficam só no navegador de quem acessa (localStorage); para pagamento e ordem de compra funcionarem de verdade, é necessário um backend (Node, Firebase, Supabase etc.) para persistir pedidos e validar transações
- **Login na área admin** — hoje `/admin` é uma URL pública; para produção, vale colocar atrás de autenticação (ex: Firebase Auth, Auth0, ou login simples validado no backend)
- **Upload de imagem do produto** — o campo `imagemUrl` já existe no modelo, falta a tela de upload
