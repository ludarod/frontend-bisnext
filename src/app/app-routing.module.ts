import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthenticationGuard } from './shared/guard/authentication.guard';

const routes: Routes = [
  {path:'', redirectTo:'login',pathMatch:'full'},
  {path:'login',loadChildren:()=>import('./modules/Auth').then(m=>m.AuthModule)},
  {path:'ganaderos',loadChildren:()=>import('./modules/Ganadero/ganaderos.module').then(m=>m.GanaderosModule),canActivate:[AuthenticationGuard]},
  {path:'animales',loadChildren:()=>import('./modules/Animales/animales.module').then(m=>m.AnimalesModule),canActivate:[AuthenticationGuard]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
