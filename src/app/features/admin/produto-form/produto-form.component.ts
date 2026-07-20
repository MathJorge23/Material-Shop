import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProdutoService } from '../../../core/services/produto.service';
import { Forma, FORMA_LABEL } from '../../../core/models/forma.enum';
import { MATERIAIS_PADRAO } from '../../../core/data/materiais.data';
import { ProdutoFormPayload } from '../../../core/models/produto.model';

const MATERIAL_PERSONALIZADO = '__outro__';

@Component({
  selector: 'app-produto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './produto-form.component.html',
  styleUrl: './produto-form.component.scss'
})
export class ProdutoFormComponent {
  formaLabel = FORMA_LABEL;
  formas = [Forma.Redondo, Forma.Quadrado, Forma.Tubo, Forma.Chapa];
  materiaisPadrao = MATERIAIS_PADRAO;
  MATERIAL_PERSONALIZADO = MATERIAL_PERSONALIZADO;

  private fb = inject(FormBuilder);

  private produtoIdEditando: string | null = null;
  modoEdicao = signal(false);
  salvo = signal(false);

  form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    materialSelecionado: [this.materiaisPadrao[0].nome, Validators.required],
    materialPersonalizado: [''],
    forma: [Forma.Redondo, Validators.required],
    densidade: [this.materiaisPadrao[0].densidade, [Validators.required, Validators.min(0.1)]],
    precoPorKg: [0, [Validators.required, Validators.min(0.01)]],
    ativo: [true],
    descricao: [''],
    minDiametro: [null as number | null],
    maxDiametro: [null as number | null],
    minLado: [null as number | null],
    maxLado: [null as number | null],
    minEspessura: [null as number | null],
    maxEspessura: [null as number | null],
    minLargura: [null as number | null],
    maxLargura: [null as number | null],
    minComprimentoM: [null as number | null],
    maxComprimentoM: [null as number | null]
  });

  formaAtual = computed(() => this.form.controls.forma.value);

  campos = computed(() => {
    const forma = this.formaAtual();
    return {
      diametro: forma === Forma.Redondo || forma === Forma.Tubo,
      lado: forma === Forma.Quadrado,
      espessura: forma === Forma.Tubo || forma === Forma.Chapa,
      largura: forma === Forma.Chapa,
      comprimentoM: forma === Forma.Redondo || forma === Forma.Quadrado || forma === Forma.Tubo,
      comprimentoMm: forma === Forma.Chapa
    };
  });

  usaMaterialPersonalizado = computed(() => this.form.controls.materialSelecionado.value === MATERIAL_PERSONALIZADO);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produtoService: ProdutoService
  ) {
    this.form.controls.materialSelecionado.valueChanges.subscribe((nomeSelecionado) => {
      const padrao = this.materiaisPadrao.find((m) => m.nome === nomeSelecionado);
      if (padrao) {
        this.form.controls.densidade.setValue(padrao.densidade);
      }
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const produto = this.produtoService.obter(id);
      if (produto) {
        this.produtoIdEditando = id;
        this.modoEdicao.set(true);
        this.preencherForm(produto);
      }
    }
  }

  private preencherForm(produto: NonNullable<ReturnType<ProdutoService['obter']>>): void {
    const materialEhPadrao = this.materiaisPadrao.some((m) => m.nome === produto.material);
    this.form.patchValue({
      nome: produto.nome,
      materialSelecionado: materialEhPadrao ? produto.material : MATERIAL_PERSONALIZADO,
      materialPersonalizado: materialEhPadrao ? '' : produto.material,
      forma: produto.forma,
      densidade: produto.densidade,
      precoPorKg: produto.precoPorKg,
      ativo: produto.ativo,
      descricao: produto.descricao ?? '',
      minDiametro: produto.limites?.minDiametro ?? null,
      maxDiametro: produto.limites?.maxDiametro ?? null,
      minLado: produto.limites?.minLado ?? null,
      maxLado: produto.limites?.maxLado ?? null,
      minEspessura: produto.limites?.minEspessura ?? null,
      maxEspessura: produto.limites?.maxEspessura ?? null,
      minLargura: produto.limites?.minLargura ?? null,
      maxLargura: produto.limites?.maxLargura ?? null,
      minComprimentoM: produto.limites?.minComprimentoM ?? null,
      maxComprimentoM: produto.limites?.maxComprimentoM ?? null
    });
  }

  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const materialPersonalizado = (v.materialPersonalizado ?? '').trim();
    const material = v.materialSelecionado === MATERIAL_PERSONALIZADO ? materialPersonalizado : v.materialSelecionado;

    if (!material) {
      this.form.controls.materialPersonalizado.setErrors({ required: true });
      return;
    }

    const payload: ProdutoFormPayload = {
      nome: (v.nome ?? '').trim(),
      material,
      forma: v.forma ?? Forma.Redondo,
      densidade: v.densidade ?? this.materiaisPadrao[0].densidade,
      precoPorKg: v.precoPorKg ?? 0,
      ativo: v.ativo ?? true,
      descricao: (v.descricao ?? '').trim() || undefined,
      limites: {
        minDiametro: v.minDiametro ?? undefined,
        maxDiametro: v.maxDiametro ?? undefined,
        minLado: v.minLado ?? undefined,
        maxLado: v.maxLado ?? undefined,
        minEspessura: v.minEspessura ?? undefined,
        maxEspessura: v.maxEspessura ?? undefined,
        minLargura: v.minLargura ?? undefined,
        maxLargura: v.maxLargura ?? undefined,
        minComprimentoM: v.minComprimentoM ?? undefined,
        maxComprimentoM: v.maxComprimentoM ?? undefined
      }
    };

    if (this.modoEdicao() && this.produtoIdEditando) {
      this.produtoService.atualizar(this.produtoIdEditando, payload);
    } else {
      this.produtoService.criar(payload);
    }

    this.salvo.set(true);
    setTimeout(() => this.router.navigate(['/admin']), 700);
  }
}
