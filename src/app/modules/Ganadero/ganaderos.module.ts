import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GanaderosRoutingModule } from './ganaderos-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PaginationModule,PageChangedEvent } from 'ngx-bootstrap/pagination';


import { CrearGanaderoComponent } from './crear-ganadero/crear-ganadero.component';
import { DetallesGanaderoComponent } from './detalles-ganadero/detalles-ganadero.component';
import { ListaGanaderosComponent } from './lista-ganaderos/lista-ganaderos.component';
import { AnimalesModule} from '../Animales';


@NgModule({
  declarations: [
    ListaGanaderosComponent,
    CrearGanaderoComponent,
    DetallesGanaderoComponent,

  ],
  imports: [
    CommonModule,
    GanaderosRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    AnimalesModule,
    PaginationModule.forRoot()
  ],

})
export class GanaderosModule { }
