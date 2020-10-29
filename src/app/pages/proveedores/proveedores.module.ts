import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProveedoresPageRoutingModule } from './proveedores-routing.module';

import { ProveedoresPage } from './proveedores.page';
import { PipesModule } from 'src/app/pipes/pipes.module';
import { ModalProveedoresPage } from '../modal-proveedores/modal-proveedores.page';
import { ModalProveedoresPageModule } from '../modal-proveedores/modal-proveedores.module';

@NgModule({
  entryComponents:[
    ModalProveedoresPage
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProveedoresPageRoutingModule,
    PipesModule,
    ModalProveedoresPageModule
  ],
  declarations: [ProveedoresPage]
})
export class ProveedoresPageModule {}
