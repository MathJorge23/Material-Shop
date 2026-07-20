import { Injectable, computed, signal } from '@angular/core';
import { DimensoesInput, ResultadoCalculo } from '../models/calculo.model';
import { Produto } from '../models/produto.model';

export interface ItemOrcamento {
  id: string;
  produto: Produto;
  dimensoes: DimensoesInput;
  resultado: ResultadoCalculo;
}

const STORAGE_KEY = 'material-shop.orcamento';

@Injectable({ providedIn: 'root' })
export class OrcamentoService {
  private itens = signal<ItemOrcamento[]>(this.carregar());

  itens$ = this.itens.asReadonly();

  total = computed(() => this.itens().reduce((soma, item) => soma + item.resultado.precoTotal, 0));

  adicionar(produto: Produto, dimensoes: DimensoesInput, resultado: ResultadoCalculo): void {
    const item: ItemOrcamento = {
      id: Math.random().toString(36).slice(2, 10),
      produto,
      dimensoes,
      resultado
    };
    this.salvar([...this.itens(), item]);
  }

  remover(id: string): void {
    this.salvar(this.itens().filter((i) => i.id !== id));
  }

  limpar(): void {
    this.salvar([]);
  }

  private salvar(lista: ItemOrcamento[]): void {
    this.itens.set(lista);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch {
      // ignora
    }
  }

  private carregar(): ItemOrcamento[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignora
    }
    return [];
  }
}
