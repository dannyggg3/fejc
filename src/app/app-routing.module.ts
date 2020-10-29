import { WebServiceService } from './services/web-service.service';
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'home', loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)},
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'articulos',
    loadChildren: () => import('./pages/articulos/articulos.module').then( m => m.ArticulosPageModule)
  },
  {
    path: 'cart',
    loadChildren: () => import('./pages/cart/cart.module').then( m => m.CartPageModule)
  },
  {
    path: 'clientes',
    loadChildren: () => import('./pages/clientes/clientes.module').then( m => m.ClientesPageModule)
  },
  {
    path: 'proveedores',
    loadChildren: () => import('./pages/proveedores/proveedores.module').then( m => m.ProveedoresPageModule)
  },
  {
    path: 'fs-list-product',
    loadChildren: () => import('./pages/facturacion_simple/fs-list-product/fs-list-product.module').then( m => m.FsListProductPageModule)
  },
  {
    path: 'fs-list-clients',
    loadChildren: () => import('./pages/facturacion_simple/fs-list-clients/fs-list-clients.module').then( m => m.FsListClientsPageModule)
  },
  {
    path: 'fs-form-cabecera',
    loadChildren: () => import('./pages/facturacion_simple/fs-form-cabecera/fs-form-cabecera.module').then( m => m.FsFormCabeceraPageModule)
  },  {
    path: 'agencias',
    loadChildren: () => import('./pages/agencias/agencias.module').then( m => m.AgenciasPageModule)
  }




];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
