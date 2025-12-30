import { Injectable } from '@angular/core';
import { SessionData } from '../interface/SessionData';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  constructor() { }

  SaveSessionData(data:SessionData):boolean{
    let saved = localStorage.getItem("session-data");
    if(saved)
      return true;
    let stringData = JSON.stringify(data);
    localStorage.setItem("session-data",stringData);
    return true;
  }

  RemoveSessionData(){
    localStorage.removeItem("session-data");
  }

  GetToken():string{
    let saved = localStorage.getItem("session-data")
    if(!saved)
      return "";
    let data = JSON.parse(saved)
    return data.token;
  }

  GetRoles():string[]{
    let saved = localStorage.getItem("session-data");
    var value:string[]=[];
    if(!saved)
      return value;
    let data = JSON.parse(saved)
    return data.roles;
  }
}
