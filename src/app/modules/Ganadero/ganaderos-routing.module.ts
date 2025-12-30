import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CrearGanaderoComponent } from './crear-ganadero/crear-ganadero.component';
import { DetallesGanaderoComponent } from './detalles-ganadero/detalles-ganadero.component';
import { ListaGanaderosComponent } from './lista-ganaderos/lista-ganaderos.component';

const routes: Routes = [
  {path:'ganaderos',component:ListaGanaderosComponent},
  {path: 'crear-ganadero', component:CrearGanaderoComponent},
  {path: 'editar-ganadero/:id', component:CrearGanaderoComponent},
  {path:'detalles/:id', component:DetallesGanaderoComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GanaderosRoutingModule { }
