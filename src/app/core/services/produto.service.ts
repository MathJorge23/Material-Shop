import { Injectable, signal } from '@angular/core';
import { Produto, ProdutoFormPayload } from '../models/produto.model';
import { Forma } from '../models/forma.enum';

const STORAGE_KEY = 'material-shop.produtos';

/**
 * CRUD de produtos. Hoje persiste em localStorage para o site funcionar
 * 100% no navegador, sem precisar de backend. Quando você tiver uma API,
 * basta trocar os métodos abaixo por chamadas HttpClient — a interface
 * pública (listar/obter/criar/atualizar/remover) pode continuar igual.
 */
@Injectable({ providedIn: 'root' })
export class ProdutoService {
  private produtos = signal<Produto[]>(this.carregar());

  produtos$ = this.produtos.asReadonly();

  listar(): Produto[] {
    return this.produtos();
  }

  listarAtivos(): Produto[] {
    return this.produtos().filter((p) => p.ativo);
  }

  obter(id: string): Produto | undefined {
    return this.produtos().find((p) => p.id === id);
  }

  criar(payload: ProdutoFormPayload): Produto {
    const agora = new Date().toISOString();
    const novo: Produto = {
      ...payload,
      id: this.gerarId(),
      criadoEm: agora,
      atualizadoEm: agora
    };
    const lista = [...this.produtos(), novo];
    this.salvar(lista);
    return novo;
  }

  atualizar(id: string, payload: ProdutoFormPayload): Produto | undefined {
    const lista = this.produtos();
    const idx = lista.findIndex((p) => p.id === id);
    if (idx === -1) return undefined;

    const atualizado: Produto = {
      ...lista[idx],
      ...payload,
      id,
      atualizadoEm: new Date().toISOString()
    };
    const novaLista = [...lista];
    novaLista[idx] = atualizado;
    this.salvar(novaLista);
    return atualizado;
  }

  remover(id: string): void {
    this.salvar(this.produtos().filter((p) => p.id !== id));
  }

  private gerarId(): string {
    return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  }

  private salvar(lista: Produto[]): void {
    this.produtos.set(lista);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch {
      // localStorage indisponível (ex: modo privado) — segue só em memória
    }
  }

  private carregar(): Produto[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignora e cai no seed abaixo
    }
    return this.seed();
  }

  /** Produtos de exemplo para o site já nascer com conteúdo */
  private seed(): Produto[] {
    const agora = new Date().toISOString();
    const base: Array<Omit<Produto, 'id' | 'criadoEm' | 'atualizadoEm'>> = [
      {
        nome: 'Barra Redonda Aço Carbono 1020',
        material: 'Aço Carbono',
        forma: Forma.Redondo,
        densidade: 7.85,
        precoPorKg: 8.5,
        ativo: true,
        descricao: 'Barra redonda maciça em aço carbono 1020, uso geral em mecânica.',
        limites: { minDiametro: 6, maxDiametro: 200, minComprimentoM: 0.1, maxComprimentoM: 6 }
      },
      {
        nome: 'Barra Redonda Inox 304',
        material: 'Aço Inox 304',
        forma: Forma.Redondo,
        densidade: 8.0,
        precoPorKg: 32,
        ativo: true,
        descricao: 'Barra redonda em inox 304, boa resistência à corrosão para uso geral.',
        limites: { minDiametro: 5, maxDiametro: 150, minComprimentoM: 0.1, maxComprimentoM: 6 }
      },
      {
        nome: 'Barra Redonda Inox 316',
        material: 'Aço Inox 316',
        forma: Forma.Redondo,
        densidade: 8.0,
        precoPorKg: 45,
        ativo: true,
        descricao: 'Barra redonda em inox 316, indicada para ambientes agressivos/marítimos.',
        limites: { minDiametro: 5, maxDiametro: 150, minComprimentoM: 0.1, maxComprimentoM: 6 }
      },
      {
        nome: 'Barra Quadrada Aço Carbono',
        material: 'Aço Carbono',
        forma: Forma.Quadrado,
        densidade: 7.85,
        precoPorKg: 8.9,
        ativo: true,
        descricao: 'Barra quadrada maciça em aço carbono.',
        limites: { minLado: 6, maxLado: 150, minComprimentoM: 0.1, maxComprimentoM: 6 }
      },
      {
        nome: 'Tubo Redondo Aço Carbono',
        material: 'Aço Carbono',
        forma: Forma.Tubo,
        densidade: 7.85,
        precoPorKg: 9.8,
        ativo: true,
        descricao: 'Tubo redondo com costura em aço carbono.',
        limites: {
          minDiametro: 12,
          maxDiametro: 300,
          minEspessura: 1,
          maxEspessura: 12,
          minComprimentoM: 0.1,
          maxComprimentoM: 6
        }
      },
      {
        nome: 'Tubo Redondo Inox 304',
        material: 'Aço Inox 304',
        forma: Forma.Tubo,
        densidade: 8.0,
        precoPorKg: 38,
        ativo: true,
        descricao: 'Tubo redondo em inox 304, acabamento polido.',
        limites: {
          minDiametro: 10,
          maxDiametro: 250,
          minEspessura: 1,
          maxEspessura: 10,
          minComprimentoM: 0.1,
          maxComprimentoM: 6
        }
      },
      {
        nome: 'Chapa Aço Carbono',
        material: 'Aço Carbono',
        forma: Forma.Chapa,
        densidade: 7.85,
        precoPorKg: 7.9,
        ativo: true,
        descricao: 'Chapa lisa em aço carbono, diversas espessuras.',
        limites: { minEspessura: 0.5, maxEspessura: 25, minLargura: 100, maxLargura: 1500 }
      },
      {
        nome: 'Chapa Inox 304',
        material: 'Aço Inox 304',
        forma: Forma.Chapa,
        densidade: 8.0,
        precoPorKg: 34,
        ativo: true,
        descricao: 'Chapa em inox 304, acabamento nº 4 (escovado).',
        limites: { minEspessura: 0.5, maxEspessura: 20, minLargura: 100, maxLargura: 1500 }
      },
      {
        nome: 'Chapa Alumínio',
        material: 'Alumínio',
        forma: Forma.Chapa,
        densidade: 2.7,
        precoPorKg: 22,
        ativo: true,
        descricao: 'Chapa de alumínio uso geral.',
        limites: { minEspessura: 0.5, maxEspessura: 25, minLargura: 100, maxLargura: 2000 }
      },
      {
        nome: 'Barra Redonda Bronze',
        material: 'Bronze',
        forma: Forma.Redondo,
        densidade: 8.8,
        precoPorKg: 55,
        ativo: true,
        descricao: 'Barra redonda em bronze TM23, usada em buchas e engrenagens.',
        limites: { minDiametro: 6, maxDiametro: 150, minComprimentoM: 0.1, maxComprimentoM: 3 }
      }
    ];

    const lista = base.map((p) => ({ ...p, id: this.gerarId(), criadoEm: agora, atualizadoEm: agora }));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch {
      // ok
    }
    return lista;
  }
}
