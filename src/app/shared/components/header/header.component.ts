import { Component, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { OrcamentoService } from '../../../core/services/orcamento.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  constructor(private orcamentoService: OrcamentoService) {}

  qtdItensOrcamento = computed(() => this.orcamentoService.itens$().length);
}
