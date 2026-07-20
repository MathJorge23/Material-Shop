import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/catalogo/catalogo-list/catalogo-list.component').then((m) => m.CatalogoListComponent)
  },
  {
    path: 'produto/:id',
    loadComponent: () =>
      import('./features/catalogo/produto-detalhe/produto-detalhe.component').then(
        (m) => m.ProdutoDetalheComponent
      )
  },
  {
    path: 'orcamento',
    loadComponent: () =>
      import('./features/orcamento/orcamento.component').then((m) => m.OrcamentoComponent)
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./features/admin/produto-list/produto-list.component').then((m) => m.ProdutoListComponent)
  },
  {
    path: 'admin/novo',
    loadComponent: () =>
      import('./features/admin/produto-form/produto-form.component').then((m) => m.ProdutoFormComponent)
  },
  {
    path: 'admin/editar/:id',
    loadComponent: () =>
      import('./features/admin/produto-form/produto-form.component').then((m) => m.ProdutoFormComponent)
  },
  { path: '**', redirectTo: '' }
];
