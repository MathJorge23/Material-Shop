# MetalCorte — Materiais sob medida

Site em Angular para venda de materiais metálicos (aço carbono, inox 304, inox
316, bronze, alumínio etc.) em barras redondas, barras quadradas, tubos e
chapas. O cliente digita a medida da peça e o preço é calculado na hora, a
partir do peso teórico. Tudo funciona no navegador, sem precisar de backend
(os dados ficam salvos no `localStorage`).

## Como rodar

Pré-requisito: Node.js 18 ou superior (recomendado 20 LTS).

```bash
npm install
npm start
```

Acesse `http://localhost:4200`.

Para gerar a versão de produção (arquivos estáticos, para subir em qualquer
hospedagem: Vercel, Netlify, um servidor próprio etc.):

```bash
npm run build
```

Os arquivos ficam em `dist/material-shop/browser`.

## Como está organizado

- `src/app/core/models` — os "tipos" do sistema: `Produto`, `Forma` (redondo,
  quadrado, tubo, chapa) e as medidas que o cliente informa.
- `src/app/core/data/materiais.data.ts` — densidade (g/cm³) padrão de cada
  material, sugerida automaticamente no cadastro. Ajuste os valores aqui se
  quiser mudar o padrão para todo mundo.
- `src/app/core/services/precificacao.service.ts` — é aqui que a mágica
  acontece: calcula volume, peso teórico e preço a partir das medidas.
- `src/app/core/services/produto.service.ts` — cadastro (CRUD) de produtos,
  salvo em `localStorage`. Já vem com 10 produtos de exemplo.
- `src/app/core/services/orcamento.service.ts` — "carrinho" com os itens que o
  cliente for calculando e adicionando.
- `src/app/features/catalogo` — páginas do cliente: lista de produtos e a
  página de detalhe com a calculadora.
- `src/app/features/orcamento` — página com o resumo do orçamento.
- `src/app/features/admin` — cadastro de produtos (`/admin`, `/admin/novo`,
  `/admin/editar/:id`). Sem login por enquanto — é só uma URL; veja a seção
  "Próximos passos" abaixo.

## Como o preço é calculado

Peso teórico = volume × densidade. O volume muda de acordo com a forma:

| Forma            | Fórmula do volume                                             |
|------------------|----------------------------------------------------------------|
| Barra redonda    | π × (diâmetro / 2)² × comprimento                              |
| Barra quadrada   | lado² × comprimento                                             |
| Tubo             | π × [ (Dext/2)² − (Dext/2 − espessura)² ] × comprimento          |
| Chapa            | espessura × largura × comprimento                               |

Preço = peso total (kg) × preço por kg cadastrado no produto.

Diâmetro, lado, espessura e largura são digitados em milímetros. O
comprimento de barras e tubos é em metros (forma como costuma ser vendido);
em chapas, comprimento e largura são em milímetros.

As densidades usadas como sugestão (podem ser editadas por produto):

- Aço Carbono: 7,85 g/cm³
- Inox 304 / Inox 316: 8,0 g/cm³
- Bronze: 8,8 g/cm³
- Alumínio: 2,7 g/cm³
- Latão: 8,5 g/cm³ · Cobre: 8,96 g/cm³ · Ferro fundido: 7,2 g/cm³

## Próximos passos sugeridos (não incluídos ainda)

- **Login na área admin**: hoje `/admin` é uma URL pública. Para produção,
  vale colocar atrás de autenticação (ex: Firebase Auth, Auth0, ou uma tela de
  login simples com usuário/senha validado num backend).
- **Backend/API real**: os dados ficam só no navegador de quem acessa
  (localStorage). Para os produtos serem os mesmos para todo mundo, dá pra
  trocar `ProdutoService` por chamadas `HttpClient` para uma API (Node,
  Firebase, Supabase etc.) — a estrutura já foi pensada pra essa troca ser
  direta.
- **Pedido/checkout de verdade**: a página de orçamento hoje só soma os itens.
  Fechar pedido, gerar PDF, enviar por WhatsApp/e-mail ou integrar pagamento
  são passos naturais depois.
- **Upload de imagem do produto**: o campo `imagemUrl` já existe no modelo,
  falta a tela de upload.

## Personalização visual

Cores, fontes e espaçamentos ficam centralizados em `src/styles.scss` (bloco
`:root`), então dá pra trocar a identidade visual toda mexendo só ali.
