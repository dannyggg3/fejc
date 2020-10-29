import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FsFormCabeceraPage } from './fs-form-cabecera.page';

const routes: Routes = [
  {
    path: '',
    component: FsFormCabeceraPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FsFormCabeceraPageRoutingModule {}
