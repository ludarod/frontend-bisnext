import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GeneralData } from 'src/app/shared/config/general-data';
import { GanaderosResponseDto } from 'src/app/modules/Ganadero/Dto/ganaderosResponseDto';
import { ApiResponse } from '../interface/ApiResponse';
import { GanaderosRequestDto } from 'src/app/modules/Ganadero/Dto/ganaderosRequestDto';

@Injectable({
  providedIn: 'root'
})
export class GanaderosService {
  url:string = GeneralData.BACKEND_URL_GANADERO;
  constructor
  (
    private _httpclient:HttpClient
  )
  { }

  GetAllGanaderos():Observable<ApiResponse>{
    return this._httpclient.get<ApiResponse>(`${this.url}/Ganaderos`);
  }

  RemoveGanadero(id:any):Observable<ApiResponse>{
    return this._httpclient.delete<ApiResponse>(`${this.url}/Eliminar?id=${id}`)
  }

  Get(id:any):Observable<ApiResponse>{
    return this._httpclient.get<ApiResponse>(`${this.url}/${id}`);
  }

  Update(id:any,data:any):Observable<ApiResponse>{
    return this._httpclient.put<ApiResponse>(`${this.url}/Actualizar?id=${id}`, data);
  }

  Create(body:GanaderosRequestDto):Observable<ApiResponse>{
      return this._httpclient.post<ApiResponse>(`${this.url}/Crear`,body);
  }
}
