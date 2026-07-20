import { Forma } from './forma.enum';

/**
 * Um Produto representa um "item de catálogo" cadastrado pelo admin:
 * um material (ex: Inox 304) em uma determinada forma (ex: Barra Redonda),
 * com sua densidade (usada no cálculo de peso teórico) e o preço por quilo.
 *
 * O cliente, na tela de detalhe, informa as medidas (diâmetro, espessura,
 * comprimento etc, dependendo da forma) e o sistema calcula peso e preço.
 */
export interface Produto {
  id: string;
  nome: string;
  material: string;
  forma: Forma;
  densidade: number; // g/cm³
  precoPorKg: number; // R$ por kg
  ativo: boolean;
  descricao?: string;
  imagemUrl?: string;
  /** Medidas mínimas/máximas aceitas, em mm, apenas para validação e sugestão ao cliente */
  limites?: LimitesDimensao;
  criadoEm: string;
  atualizadoEm: string;
}

export interface LimitesDimensao {
  minDiametro?: number;
  maxDiametro?: number;
  minLado?: number;
  maxLado?: number;
  minEspessura?: number;
  maxEspessura?: number;
  minComprimentoM?: number;
  maxComprimentoM?: number;
  minLargura?: number;
  maxLargura?: number;
}

export type ProdutoFormPayload = Omit<Produto, 'id' | 'criadoEm' | 'atualizadoEm'>;
