/**
 * Medidas que o cliente digita. Nem todos os campos se aplicam a
 * todas as formas — o formulário mostra só os campos relevantes.
 *
 * Unidades: diâmetro / lado / espessura / largura em milímetros (mm).
 * Comprimento em metros (m), pois barras e tubos costumam ser vendidos por metro.
 * Para chapas, comprimento e largura são em milímetros.
 */
export interface DimensoesInput {
  diametroMm?: number; // redondo, tubo (diâmetro externo)
  espessuraMm?: number; // tubo (parede), chapa
  ladoMm?: number; // quadrado
  larguraMm?: number; // chapa
  comprimentoM?: number; // redondo, quadrado, tubo
  comprimentoMm?: number; // chapa
  quantidade: number; // nº de peças/barras/chapas
}

export interface ResultadoCalculo {
  volumeCm3: number;
  pesoUnitarioKg: number;
  pesoTotalKg: number;
  precoUnitario: number;
  precoTotal: number;
}
