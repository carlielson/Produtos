import { Routes } from '@angular/router';
import { ProdutosListaComponent } from './pages/produtos-lista/produtos-lista.component';
import { ProdutosFormComponent } from './pages/produtos-form/produtos-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'produtos', pathMatch: 'full' },
  { path: 'produtos', component: ProdutosListaComponent },
  { path: 'produtos/novo', component: ProdutosFormComponent },
  { path: 'produtos/:id/editar', component: ProdutosFormComponent }
];
