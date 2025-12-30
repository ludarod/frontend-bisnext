import { KeyValuePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { GanaderosService } from 'src/app/shared/services/ganaderos.service';
import { GanaderosResponseDto } from '../Dto/ganaderosResponseDto';
import { ApiResponse } from 'src/app/shared/interface/ApiResponse';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { GeneralData } from 'src/app/shared/config/general-data';


@Component({
  selector: 'app-lista-ganaderos',
  templateUrl: './lista-ganaderos.component.html',
  styleUrls: ['./lista-ganaderos.component.css']
})
export class ListaGanaderosComponent implements OnInit {
  listadoGanaderos:GanaderosResponseDto[]=[];
  page=1;
  pageSize=10;
  totalItems=0;
  constructor(
    private toastr:ToastrService,
    private _ganaderosService:GanaderosService
  ){}

  ngOnInit(): void {
    this.listarGanaderos();
  }

  listarGanaderos(){
    this._ganaderosService.GetAllGanaderos().subscribe({
      next:(data:ApiResponse)=>{
       console.log(data);
       this.listadoGanaderos = data.result;
       this.totalItems = this.listadoGanaderos.length/this.pageSize;
       console.log(this.listadoGanaderos);
      },
      error:(error)=>{
        alert(GeneralData.ALERT_ERROR + error);
      }
    })
  };

  eliminarGanadero(id:any){
    this._ganaderosService.RemoveGanadero(id).subscribe({
      next:(data:ApiResponse)=>{
        if(!data.isSuccess)
          this.toastr.warning(data.errorMessages[0], GeneralData.TITTLE_DELETE_NOTIFICATION);
        else
          this.toastr.success(GeneralData.SUCCESS_DELETE_DATA, GeneralData.TITTLE_DELETE_NOTIFICATION);
      },
      error(err) {
        alert(GeneralData.ALERT_ERROR + err);
      },
    })
  };

  pageChanged(event: PageChangedEvent): void {
    this.page = event.page;
  }

}
