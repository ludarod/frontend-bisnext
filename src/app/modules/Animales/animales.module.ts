import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AnimalesRoutingModule } from './animales-routing.module';
import { CrearAnimalesComponent } from './crear-animales/crear-animales.component';
import { DetallesAnimalesComponent } from './detalles-animales/detalles-animales.component';
import { ListaAnimalesComponent } from './lista-animales/lista-animales.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    ListaAnimalesComponent,
    CrearAnimalesComponent,
    DetallesAnimalesComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AnimalesRoutingModule
  ],
  exports:[DetallesAnimalesComponent]

})
export class AnimalesModule { }
