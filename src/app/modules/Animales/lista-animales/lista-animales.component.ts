import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AnimalesService } from 'src/app/shared/services/animales.service';
import { AnimalClientResponseDto } from '../Dto/AnimalClientResponseDto';
import { ApiResponse } from 'src/app/shared/interface/ApiResponse';


@Component({
  selector: 'app-lista-animales',
  templateUrl: './lista-animales.component.html',
  styleUrls: ['./lista-animales.component.css']
})
export class ListaAnimalesComponent implements OnInit {
  listadoAnimales:Array<AnimalClientResponseDto> = new Array<AnimalClientResponseDto>();
  constructor(
    private _animalesService:AnimalesService,
    private toastr:ToastrService
  ){}

  ngOnInit(): void {
    this.listarAnimales();
  }

  listarAnimales(){
    this._animalesService.GetAllAnimales().subscribe({
      next:(data:ApiResponse)=>{
       console.log(data);
       this.listadoAnimales = data.result;
       console.log(this.listadoAnimales);
      },
      error:(error)=>{}
    })
  };

  eliminarGanadero(id:any){};
}
