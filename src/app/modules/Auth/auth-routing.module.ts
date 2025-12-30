import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PanelControlComponent } from './panel-control/panel-control.component';
import { RecuperarPasswordComponent } from './recuperar-password/recuperar-password.component';
import { RegistrarseComponent } from './registrarse/registrarse.component';
import { VerificarCorreoComponent } from './verificar-correo/verificar-correo.component';
import { LogginComponent } from './loggin/loggin.component';
import { AuthAdminRoleGuard } from 'src/app/shared/guard/auth-admin-role.guard';


const routes: Routes = [
  {path:'',component:LogginComponent},
  {path:'registrarse', component:RegistrarseComponent,canActivate:[AuthAdminRoleGuard]},
  {path:'recuperar',component:RecuperarPasswordComponent},
  {path:'verificar',component:VerificarCorreoComponent},
  {path:'panel',component:PanelControlComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
