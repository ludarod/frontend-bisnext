import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { EMPTY_OBSERVER } from 'rxjs/internal/Subscriber';
import { GeneralData } from 'src/app/shared/config/general-data';
import { LoginDto } from 'src/app/modules/Auth/Dto/loginDto';
import { SessionData } from '../interface/SessionData';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  sessionSubject: BehaviorSubject<SessionData> = new BehaviorSubject<SessionData>(new SessionData())
  url:String = GeneralData.BACKEND_URL_USER;
  constructor(private _httpCliente:HttpClient)
  {
    this.IsActiveSession();
  }

  login(loginRequest:LoginDto):Observable<SessionData>{
    return this._httpCliente.post<SessionData>(`${this.url}/Login`,
      {
        email: loginRequest.email,
        password: loginRequest.password
      }
    )
  }

  //verificar la si la seccion esta activa o no
  IsActiveSession():boolean{
    let dataActive = localStorage.getItem("session-data");
    if(!dataActive)
      return false;
    let objectData = JSON.parse(dataActive);
    objectData.isLoggedIn = true;
    this.RefreshSessionData(objectData);
    return true;
  }

  //Chequear constantemente la informacion de una session iniciada
  RefreshSessionData(data:SessionData){
    this.sessionSubject.next(data)
  }

  GetSessionStatus(){
    return this.sessionSubject.asObservable();
  }
}
