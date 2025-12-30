import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-detalles-animales',
  templateUrl: './detalles-animales.component.html',
  styleUrls: ['./detalles-animales.component.css']
})
export class DetallesAnimalesComponent implements OnInit {

  listadoAnimales:[]=[];
  constructor(
    private _toast:ToastrService
  ){

  }

  ngOnInit(): void {
    this.listarDatos();
  }

  listarDatos(){}
  eliminarAnimales(id:any){
    
  }
}
