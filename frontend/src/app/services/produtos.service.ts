import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  quantidade: number;
  criadoEm: string;
}

export interface CriarProdutoDto {
  nome: string;
  descricao?: string;
  preco: number;
  quantidade: number;
}

export interface AtualizarProdutoDto {
  nome: string;
  descricao?: string;
  preco: number;
  quantidade: number;
}

@Injectable({ providedIn: 'root' })
export class ProdutosService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  listar(): Observable<Produto[]> {
    return this.http.get<Produto[]>(`${this.baseUrl}/api/produtos`);
  }

  obter(id: string): Observable<Produto> {
    return this.http.get<Produto>(`${this.baseUrl}/api/produtos/${id}`);
  }

  criar(dto: CriarProdutoDto): Observable<Produto> {
    return this.http.post<Produto>(`${this.baseUrl}/api/produtos`, dto);
  }

  atualizar(id: string, dto: AtualizarProdutoDto): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/api/produtos/${id}`, dto);
  }

  remover(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/produtos/${id}`);
  }
}