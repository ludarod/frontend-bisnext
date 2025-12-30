import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CrearAnimalesComponent } from './crear-animales/crear-animales.component';
import { DetallesAnimalesComponent } from './detalles-animales/detalles-animales.component';
import { ListaAnimalesComponent } from './lista-animales/lista-animales.component';

const routes: Routes = [
  {path:'animales',component:ListaAnimalesComponent},
  {path:'crear-animales/:idBtn/:id',component:CrearAnimalesComponent},
  {path:'editar-animales/:idBtn/:id',component:CrearAnimalesComponent},
  {path:'detalles/:id',component:DetallesAnimalesComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AnimalesRoutingModule { }
