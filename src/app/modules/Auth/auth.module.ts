import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule } from './auth-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { LogginComponent } from './loggin/loggin.component';
import { PanelControlComponent } from './panel-control/panel-control.component';
import { RecuperarPasswordComponent } from './recuperar-password/recuperar-password.component';
import { RegistrarseComponent } from './registrarse/registrarse.component';
import { VerificarCorreoComponent } from './verificar-correo/verificar-correo.component';



@NgModule({
  declarations: [
    LogginComponent,
    RegistrarseComponent,
    RecuperarPasswordComponent,
    VerificarCorreoComponent,
    PanelControlComponent,
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class AuthModule { }
