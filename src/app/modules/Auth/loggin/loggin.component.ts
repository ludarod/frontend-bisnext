import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AppComponent } from 'src/app/app.component';
import { GeneralData } from 'src/app/shared/config/general-data';
import { LoginDto } from '../Dto/loginDto';
import { AuthService } from 'src/app/shared/services/auth.service';
import { catchError } from 'rxjs';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { SessionData } from 'src/app/shared/interface/SessionData';



@Component({
  selector: 'app-loggin',
  templateUrl: './loggin.component.html',
  styleUrls: ['./loggin.component.css']
})
export class LogginComponent{
  form!: FormGroup;
  credential: LoginDto = new LoginDto();

  constructor(
      private _authService:AuthService,
      private _localStorageService:LocalStorageService,
      private _router:Router
    ){
    this.CreateForm();
  }

  CreateForm(){
    this.form = new FormGroup({
      email: new FormControl("",[Validators.required,Validators.email]),
      password: new FormControl("",[Validators.required,Validators.minLength(GeneralData.MIN_PASSWORD_LENGHT)])
    })
  }

  get GetForm(){
    return this.form.controls;
  }

  onClickLogin(e:string, p:string){
    if(!this.form.valid){

    }
    this.credential.email = this.GetForm['email'].value
    this.credential.password = this.GetForm['password'].value;
    this._authService.login(this.credential).subscribe({
      next:(data:SessionData)=>{
        console.log(data);
        if(data.userLogin != null){
          this._localStorageService.SaveSessionData(data);
          data.isLoggedIn = true;
          this._authService.RefreshSessionData(data)
          this._router.navigate(["/ganaderos/ganaderos"])
        }
        else{alert(GeneralData.USER_NOT_FOUND_MESSAGE);}
      },
      error:(error:any)=>{console.log(GeneralData.GENERAL_ERROR_MESSAGE);}
    })
  }
}
