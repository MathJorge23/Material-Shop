import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrcamentoService } from '../../core/services/orcamento.service';
import { FORMA_LABEL } from '../../core/models/forma.enum';

@Component({
  selector: 'app-orcamento',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './orcamento.component.html',
  styleUrl: './orcamento.component.scss'
})
export class OrcamentoComponent {
  formaLabel = FORMA_LABEL;

  constructor(public orcamentoService: OrcamentoService) {}

  descricaoMedidas(dim: any, forma: string): string {
    const partes: string[] = [];
    if (dim.diametroMm) partes.push(`Ø${dim.diametroMm}mm`);
    if (dim.ladoMm) partes.push(`lado ${dim.ladoMm}mm`);
    if (dim.espessuraMm) partes.push(`esp. ${dim.espessuraMm}mm`);
    if (dim.larguraMm) partes.push(`larg. ${dim.larguraMm}mm`);
    if (dim.comprimentoM) partes.push(`compr. ${dim.comprimentoM}m`);
    if (dim.comprimentoMm) partes.push(`compr. ${dim.comprimentoMm}mm`);
    partes.push(`qtd. ${dim.quantidade}`);
    return partes.join(' · ');
  }

  remover(id: string): void {
    this.orcamentoService.remover(id);
  }

  limpar(): void {
    this.orcamentoService.limpar();
  }
}
