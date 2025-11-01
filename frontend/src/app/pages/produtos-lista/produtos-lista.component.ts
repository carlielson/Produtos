import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProdutosService, Produto } from '../../services/produtos.service';
import { PoPageModule } from '@po-ui/ng-components';
import { PoPageAction } from '@po-ui/ng-components';
import { PoTableModule, PoTableAction } from '@po-ui/ng-components';
import { PoTableLiterals } from '@po-ui/ng-components';
import { PoButtonModule } from '@po-ui/ng-components';
import { PoNotificationService } from '@po-ui/ng-components';
import { PoNotificationModule } from '@po-ui/ng-components';

@Component({
  selector: 'app-produtos-lista',
  standalone: true,
  imports: [CommonModule, PoPageModule, PoTableModule, PoButtonModule, PoNotificationModule],
  templateUrl: './produtos-lista.component.html',
  styleUrls: ['./produtos-lista.component.scss']
})
export class ProdutosListaComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly service = inject(ProdutosService);
  private readonly notification = inject(PoNotificationService);
  readonly produtos = signal<Produto[]>([]);
  readonly carregando = signal<boolean>(false);
  readonly erro = signal<string | null>(null);
  readonly acaoTabela: PoTableAction[] = [
    {
      label: 'Editar',
      action: (item: Produto) => this.router.navigate(['/produtos', item.id, 'editar'])
    },
    {
      label: 'Excluir',
      action: (item: Produto) => this.remover(item)
    }
  ];

  readonly literalsTabela: PoTableLiterals = {
    columnsManager: 'Gerenciador de colunas'
  };

  readonly acoesPagina: PoPageAction[] = [
    {
      label: 'Novo produto',
      action: () => this.novo(),
      type: 'primary',
      icon: 'po-icon-plus'
    }
  ];

  ngOnInit(): void {
    this.carregando.set(true);
    this.service.listar().subscribe({
      next: (lista) => {
        this.produtos.set(lista);
        this.carregando.set(false);
      },
      error: (err: unknown) => {
        this.erro.set('Falha ao carregar produtos');
        this.carregando.set(false);
        console.error(err);
      }
    });
  }

  novo() {
    this.router.navigate(['/produtos/novo']);
  }

  formatCurrencyBRL(value: unknown): string {
    const num = typeof value === 'number' ? value : Number(value);
    if (isNaN(num)) {
      return '';
    }
    try {
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(num);
    } catch {
      return String(value ?? '');
    }
  }

  formatDateBR(value: unknown): string {
    if (!value) return '';
    try {
      const d = typeof value === 'string' || typeof value === 'number' ? new Date(value) : (value as Date);
      if (isNaN(d.getTime())) return String(value);
      return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      }).format(d);
    } catch {
      return String(value);
    }
  }

  private remover(item: Produto) {
    if (!item.id) {
      return;
    }
    this.carregando.set(true);
    this.service.remover(item.id).subscribe({
      next: () => {
        this.notification.success('Produto removido com sucesso');
        this.produtos.set(this.produtos().filter(p => p.id !== item.id));
        this.carregando.set(false);
      },
      error: (err: unknown) => {
        this.notification.error('Falha ao remover produto');
        this.carregando.set(false);
        console.error(err);
      }
    });
  }
}