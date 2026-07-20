export enum Forma {
  Redondo = 'redondo',
  Quadrado = 'quadrado',
  Tubo = 'tubo',
  Chapa = 'chapa'
}

export const FORMA_LABEL: Record<Forma, string> = {
  [Forma.Redondo]: 'Barra Redonda',
  [Forma.Quadrado]: 'Barra Quadrada',
  [Forma.Tubo]: 'Tubo',
  [Forma.Chapa]: 'Chapa'
};
