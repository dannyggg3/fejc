import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FsModalMetodosPagoPage } from './fs-modal-metodos-pago.page';

const routes: Routes = [
  {
    path: '',
    component: FsModalMetodosPagoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FsModalMetodosPagoPageRoutingModule {}
