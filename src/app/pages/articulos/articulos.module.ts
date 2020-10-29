import { PipesModule } from './../../pipes/pipes.module';
import { ModalArticulosPageModule } from './../modal-articulos/modal-articulos.module';
import { ModalArticulosPage } from './../modal-articulos/modal-articulos.page';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ArticulosPageRoutingModule } from './articulos-routing.module';

import { ArticulosPage } from './articulos.page';

@NgModule({
  entryComponents:[
    ModalArticulosPage
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ArticulosPageRoutingModule,
    ModalArticulosPageModule,
    PipesModule
  ],
  declarations: [ArticulosPage]
})
export class ArticulosPageModule {}
