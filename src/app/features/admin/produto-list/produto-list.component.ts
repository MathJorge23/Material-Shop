import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProdutoService } from '../../../core/services/produto.service';
import { FORMA_LABEL } from '../../../core/models/forma.enum';

@Component({
  selector: 'app-produto-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './produto-list.component.html',
  styleUrl: './produto-list.component.scss'
})
export class ProdutoListComponent {
  formaLabel = FORMA_LABEL;

  constructor(public produtoService: ProdutoService) {}

  remover(id: string, nome: string): void {
    const confirmado = confirm(`Remover "${nome}" do catálogo? Essa ação não pode ser desfeita.`);
    if (confirmado) {
      this.produtoService.remover(id);
    }
  }
}
