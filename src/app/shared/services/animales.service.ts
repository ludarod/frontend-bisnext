import { Injectable } from '@angular/core';
import { GeneralData } from '../config/general-data';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../interface/ApiResponse';

@Injectable({
  providedIn: 'root'
})
export class AnimalesService {
  url:string = GeneralData.BACKEND_URL_ANIMAL;
  constructor
  (
    private _httpclient:HttpClient
  )
  { }

  GetAllAnimales():Observable<ApiResponse>{
    return this._httpclient.get<ApiResponse>(`${this.url}/Animales`);
  }
}
