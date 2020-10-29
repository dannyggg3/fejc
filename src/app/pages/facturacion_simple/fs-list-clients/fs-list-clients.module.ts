import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FsListClientsPageRoutingModule } from './fs-list-clients-routing.module';

import { FsListClientsPage } from './fs-list-clients.page';
import { PipesModule } from 'src/app/pipes/pipes.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PipesModule,
    FsListClientsPageRoutingModule
  ],
  declarations: [FsListClientsPage]
})
export class FsListClientsPageModule {}
