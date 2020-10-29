import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { FsFormCabeceraPageRoutingModule } from './fs-form-cabecera-routing.module';
import { FsFormCabeceraPage } from './fs-form-cabecera.page';
import { FsModalMetodosPagoPage } from '../fs-modal-metodos-pago/fs-modal-metodos-pago.page';
import { FsModalMetodosPagoPageModule } from '../fs-modal-metodos-pago/fs-modal-metodos-pago.module';

@NgModule({
  entryComponents:[
    FsModalMetodosPagoPage
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FsFormCabeceraPageRoutingModule,
    FsModalMetodosPagoPageModule
  ],
  declarations: [FsFormCabeceraPage]
})
export class FsFormCabeceraPageModule {}
