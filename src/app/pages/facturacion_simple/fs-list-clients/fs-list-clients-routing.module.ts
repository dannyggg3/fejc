import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FsListClientsPage } from './fs-list-clients.page';

const routes: Routes = [
  {
    path: '',
    component: FsListClientsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FsListClientsPageRoutingModule {}
