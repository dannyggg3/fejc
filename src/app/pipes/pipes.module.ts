import { NgModule } from '@angular/core';
import { FiltroPipe } from './filtro.pipe';
import { FiltroClientesPipe } from './filtro-clientes.pipe';



@NgModule({
  declarations: [FiltroPipe, FiltroClientesPipe],
  exports: [FiltroPipe,FiltroClientesPipe]

})
export class PipesModule { }
