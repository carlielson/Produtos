import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PoPageModule } from '@po-ui/ng-components';
import { PoButtonModule } from '@po-ui/ng-components';
import { PoFieldModule } from '@po-ui/ng-components';
import { PoNotificationService } from '@po-ui/ng-components';
import { PoNotificationModule } from '@po-ui/ng-components';
import { ProdutosService, Produto } from '../../services/produtos.service';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'app-produtos-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PoPageModule,
    PoButtonModule,
    PoFieldModule,
    PoNotificationModule
  ],
  templateUrl: './produtos-form.component.html',
  styleUrls: ['./produtos-form.component.scss']
})
export class ProdutosFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(ProdutosService);
  private readonly notification = inject(PoNotificationService);

  readonly carregando = signal<boolean>(false);
  readonly titulo = signal<string>('Novo Produto');
  private produtoId: string | null = null;

  readonly form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    descricao: [''],
    preco: [0, [Validators.required, Validators.min(0)]],
    quantidade: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.produtoId = id;
        this.titulo.set('Editar Produto');
        this.carregar(id);
      }
    });
  }

  private carregar(id: string) {
    this.carregando.set(true);
    this.service.obter(id).subscribe({
      next: (p: Produto) => {
        this.form.patchValue({
          nome: p.nome,
          descricao: p.descricao ?? '',
          preco: p.preco ?? 0,
          quantidade: p.quantidade ?? 0
        });
        this.carregando.set(false);
      },
      error: (err: unknown) => {
        this.notification.error('Falha ao carregar produto');
        this.carregando.set(false);
        console.error(err);
      }
    });
  }

  salvar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const payload = this.form.getRawValue();
    this.carregando.set(true);

    const obs: Observable<void> = this.produtoId
      ? this.service.atualizar(this.produtoId, {
          nome: payload.nome!,
          descricao: payload.descricao ?? '',
          preco: Number(payload.preco ?? 0),
          quantidade: Number(payload.quantidade ?? 0)
        })
      : this.service.criar({
          nome: payload.nome!,
          descricao: payload.descricao ?? '',
          preco: Number(payload.preco ?? 0),
          quantidade: Number(payload.quantidade ?? 0)
        }).pipe(map(() => void 0));

    obs.subscribe({
      next: () => {
        this.notification.success('Produto salvo com sucesso');
        this.carregando.set(false);
        this.router.navigate(['/produtos']);
      },
      error: (err: unknown) => {
        this.notification.error('Falha ao salvar produto');
        this.carregando.set(false);
        console.error(err);
      }
    });
  }

  cancelar() {
    this.router.navigate(['/produtos']);
  }
}