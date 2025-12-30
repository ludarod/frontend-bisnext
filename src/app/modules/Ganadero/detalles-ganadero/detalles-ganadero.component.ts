import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detalles-ganadero',
  templateUrl: './detalles-ganadero.component.html',
  styleUrls: ['./detalles-ganadero.component.css']
})
export class DetallesGanaderoComponent implements OnInit {
  idGanadero:string|any;
  idDireccion: string|any;
  fullDireccion:string|any;
  fecha="";
  ci="";
  telefono="";
  fullNombre="";
  cont=0;
  constructor(
    private _aRoutin:ActivatedRoute
  ){
    this.idGanadero = this._aRoutin.snapshot.paramMap.get('id');
  }
  ngOnInit(): void {
    this.mostraDatos();

  }

  mostraDatos(){};
}
