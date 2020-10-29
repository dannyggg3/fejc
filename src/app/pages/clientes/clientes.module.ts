import { ModalClientesPageModule } from './../modal-clientes/modal-clientes.module';
import { PipesModule } from './../../pipes/pipes.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ClientesPageRoutingModule } from './clientes-routing.module';
import { ClientesPage } from './clientes.page';
import { ModalClientesPage } from '../modal-clientes/modal-clientes.page';

@NgModule({
  entryComponents:[
    ModalClientesPage
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ClientesPageRoutingModule,
    PipesModule,
    ModalClientesPageModule
  ],
  declarations: [ClientesPage]
})
export class ClientesPageModule {}
