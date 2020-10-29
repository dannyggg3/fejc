import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FsListProductPageRoutingModule } from './fs-list-product-routing.module';

import { FsListProductPage } from './fs-list-product.page';
import { PipesModule } from 'src/app/pipes/pipes.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FsListProductPageRoutingModule,
    PipesModule

  ],
  declarations: [FsListProductPage]
})
export class FsListProductPageModule {}
