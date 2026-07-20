export interface MaterialPadrao {
  nome: string;
  densidade: number; // g/cm³
}

/**
 * Densidades de referência (g/cm³). São valores médios de mercado —
 * o cadastro permite ajustar caso o fornecedor informe outro valor.
 */
export const MATERIAIS_PADRAO: MaterialPadrao[] = [
  { nome: 'Aço Carbono', densidade: 7.85 },
  { nome: 'Aço Inox 304', densidade: 8.0 },
  { nome: 'Aço Inox 316', densidade: 8.0 },
  { nome: 'Bronze', densidade: 8.8 },
  { nome: 'Alumínio', densidade: 2.7 },
  { nome: 'Latão', densidade: 8.5 },
  { nome: 'Cobre', densidade: 8.96 },
  { nome: 'Ferro Fundido', densidade: 7.2 }
];
