import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FsListProductPage } from './fs-list-product.page';

const routes: Routes = [
  {
    path: '',
    component: FsListProductPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FsListProductPageRoutingModule {}
