import { Component, computed, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProdutoService } from '../../../core/services/produto.service';
import { Forma, FORMA_LABEL } from '../../../core/models/forma.enum';

@Component({
  selector: 'app-catalogo-list',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  templateUrl: './catalogo-list.component.html',
  styleUrl: './catalogo-list.component.scss'
})
export class CatalogoListComponent {
  formaLabel = FORMA_LABEL;
  Forma = Forma;

  filtroMaterial = signal<string>('todos');
  filtroForma = signal<string>('todos');
  busca = signal<string>('');

  private todosProdutos = computed(() => this.produtoService.produtos$().filter((p) => p.ativo));

  materiaisDisponiveis = computed(() => {
    const nomes = new Set(this.todosProdutos().map((p) => p.material));
    return Array.from(nomes).sort();
  });

  produtosFiltrados = computed(() => {
    const material = this.filtroMaterial();
    const forma = this.filtroForma();
    const termo = this.busca().trim().toLowerCase();

    return this.todosProdutos().filter((p) => {
      const bateMaterial = material === 'todos' || p.material === material;
      const bateForma = forma === 'todos' || p.forma === forma;
      const bateBusca = !termo || p.nome.toLowerCase().includes(termo) || p.material.toLowerCase().includes(termo);
      return bateMaterial && bateForma && bateBusca;
    });
  });

  constructor(private produtoService: ProdutoService) {}

  onBuscaChange(valor: string): void {
    this.busca.set(valor);
  }
}
