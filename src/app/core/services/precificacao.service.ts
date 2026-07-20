import { Injectable } from '@angular/core';
import { Forma } from '../models/forma.enum';
import { Produto } from '../models/produto.model';
import { DimensoesInput, ResultadoCalculo } from '../models/calculo.model';

/**
 * Regras de cálculo (peso teórico = volume x densidade):
 *
 * - Redondo (barra redonda): V = π * (d/2)² * L
 * - Quadrado (barra quadrada): V = lado² * L
 * - Tubo: V = π * [ (Dext/2)² - (Dext/2 - espessura)² ] * L
 * - Chapa: V = espessura * largura * comprimento
 *
 * Tudo é calculado internamente em centímetros para chegar a cm³,
 * depois peso(kg) = volume(cm³) * densidade(g/cm³) / 1000.
 */
@Injectable({ providedIn: 'root' })
export class PrecificacaoService {
  calcular(produto: Produto, dim: DimensoesInput): ResultadoCalculo {
    const volumeCm3 = this.calcularVolumeCm3(produto.forma, dim);
    const pesoUnitarioKg = (volumeCm3 * produto.densidade) / 1000;
    const quantidade = dim.quantidade && dim.quantidade > 0 ? dim.quantidade : 1;
    const pesoTotalKg = pesoUnitarioKg * quantidade;
    const precoUnitario = pesoUnitarioKg * produto.precoPorKg;
    const precoTotal = pesoTotalKg * produto.precoPorKg;

    return {
      volumeCm3: this.arredondar(volumeCm3),
      pesoUnitarioKg: this.arredondar(pesoUnitarioKg, 4),
      pesoTotalKg: this.arredondar(pesoTotalKg, 4),
      precoUnitario: this.arredondar(precoUnitario),
      precoTotal: this.arredondar(precoTotal)
    };
  }

  private calcularVolumeCm3(forma: Forma, dim: DimensoesInput): number {
    switch (forma) {
      case Forma.Redondo: {
        const dCm = this.mmParaCm(dim.diametroMm);
        const lCm = this.mParaCm(dim.comprimentoM);
        return Math.PI * Math.pow(dCm / 2, 2) * lCm;
      }
      case Forma.Quadrado: {
        const ladoCm = this.mmParaCm(dim.ladoMm);
        const lCm = this.mParaCm(dim.comprimentoM);
        return Math.pow(ladoCm, 2) * lCm;
      }
      case Forma.Tubo: {
        const dExtCm = this.mmParaCm(dim.diametroMm);
        const espCm = this.mmParaCm(dim.espessuraMm);
        const raioExt = dExtCm / 2;
        const raioInt = Math.max(raioExt - espCm, 0);
        const lCm = this.mParaCm(dim.comprimentoM);
        return Math.PI * (Math.pow(raioExt, 2) - Math.pow(raioInt, 2)) * lCm;
      }
      case Forma.Chapa: {
        const espCm = this.mmParaCm(dim.espessuraMm);
        const largCm = this.mmParaCm(dim.larguraMm);
        const compCm = this.mmParaCm(dim.comprimentoMm);
        return espCm * largCm * compCm;
      }
      default:
        return 0;
    }
  }

  /** Retorna quais campos de dimensão devem aparecer no formulário para a forma escolhida */
  camposParaForma(forma: Forma): {
    diametro: boolean;
    lado: boolean;
    espessura: boolean;
    largura: boolean;
    comprimentoM: boolean;
    comprimentoMm: boolean;
  } {
    return {
      diametro: forma === Forma.Redondo || forma === Forma.Tubo,
      lado: forma === Forma.Quadrado,
      espessura: forma === Forma.Tubo || forma === Forma.Chapa,
      largura: forma === Forma.Chapa,
      comprimentoM: forma === Forma.Redondo || forma === Forma.Quadrado || forma === Forma.Tubo,
      comprimentoMm: forma === Forma.Chapa
    };
  }

  private mmParaCm(mm?: number): number {
    return (mm ?? 0) / 10;
  }

  private mParaCm(m?: number): number {
    return (m ?? 0) * 100;
  }

  private arredondar(valor: number, casas = 2): number {
    const fator = Math.pow(10, casas);
    return Math.round(valor * fator) / fator;
  }
}
