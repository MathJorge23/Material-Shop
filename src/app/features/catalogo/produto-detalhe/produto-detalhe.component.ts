import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProdutoService } from '../../../core/services/produto.service';
import { PrecificacaoService } from '../../../core/services/precificacao.service';
import { OrcamentoService } from '../../../core/services/orcamento.service';
import { FORMA_LABEL } from '../../../core/models/forma.enum';
import { DimensoesInput, ResultadoCalculo } from '../../../core/models/calculo.model';
import { Produto } from '../../../core/models/produto.model';

@Component({
  selector: 'app-produto-detalhe',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './produto-detalhe.component.html',
  styleUrl: './produto-detalhe.component.scss'
})
export class ProdutoDetalheComponent {
  formaLabel = FORMA_LABEL;

  produto = signal<Produto | undefined>(undefined);
  naoEncontrado = signal(false);

  campos = computed(() => {
    const p = this.produto();
    return p ? this.precificacaoService.camposParaForma(p.forma) : null;
  });

  dimensoes = signal<DimensoesInput>({ quantidade: 1 });
  resultado = signal<ResultadoCalculo | null>(null);
  erro = signal<string | null>(null);
  adicionado = signal(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produtoService: ProdutoService,
    private precificacaoService: PrecificacaoService,
    private orcamentoService: OrcamentoService
  ) {
    const id = this.route.snapshot.paramMap.get('id');
    const produto = id ? this.produtoService.obter(id) : undefined;
    if (!produto) {
      this.naoEncontrado.set(true);
    } else {
      this.produto.set(produto);
    }
  }

  atualizarCampo(campo: keyof DimensoesInput, valor: string): void {
    const numero = valor === '' ? undefined : Number(valor);
    this.dimensoes.update((atual) => ({ ...atual, [campo]: numero }));
    this.resultado.set(null);
    this.adicionado.set(false);
  }

  calcular(): void {
    const produto = this.produto();
    const campos = this.campos();
    if (!produto || !campos) return;

    const dim = this.dimensoes();
    const faltando: string[] = [];

    if (campos.diametro && !dim.diametroMm) faltando.push('diâmetro');
    if (campos.lado && !dim.ladoMm) faltando.push('lado');
    if (campos.espessura && !dim.espessuraMm) faltando.push('espessura');
    if (campos.largura && !dim.larguraMm) faltando.push('largura');
    if (campos.comprimentoM && !dim.comprimentoM) faltando.push('comprimento');
    if (campos.comprimentoMm && !dim.comprimentoMm) faltando.push('comprimento');

    if (faltando.length > 0) {
      this.erro.set(`Preencha: ${faltando.join(', ')}.`);
      this.resultado.set(null);
      return;
    }

    if (produto.forma === 'tubo' && dim.espessuraMm && dim.diametroMm && dim.espessuraMm * 2 >= dim.diametroMm) {
      this.erro.set('A espessura da parede não pode ser maior ou igual ao raio (diâmetro / 2).');
      this.resultado.set(null);
      return;
    }

    this.erro.set(null);
    const quantidade = dim.quantidade && dim.quantidade > 0 ? dim.quantidade : 1;
    const resultado = this.precificacaoService.calcular(produto, { ...dim, quantidade });
    this.resultado.set(resultado);
    this.adicionado.set(false);
  }

  adicionarAoOrcamento(): void {
    const produto = this.produto();
    const resultado = this.resultado();
    if (!produto || !resultado) return;

    this.orcamentoService.adicionar(produto, this.dimensoes(), resultado);
    this.adicionado.set(true);
  }

  irParaOrcamento(): void {
    this.router.navigate(['/orcamento']);
  }
}
