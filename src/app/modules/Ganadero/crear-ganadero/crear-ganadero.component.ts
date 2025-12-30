import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { GeneralData } from 'src/app/shared/config/general-data';
import { Colecciones } from 'src/app/shared/datos/collecciones';
import { GanaderosService } from 'src/app/shared/services/ganaderos.service';
import { ApiResponse } from 'src/app/shared/interface/ApiResponse';
import {GanaderosRequestDto} from 'src/app/modules/Ganadero/Dto/ganaderosRequestDto'


@Component({
  selector: 'app-crear-ganadero',
  templateUrl: './crear-ganadero.component.html',
  styleUrls: ['./crear-ganadero.component.css']
})
export class CrearGanaderoComponent implements OnInit{
  crearGanadero: FormGroup;

  idEditar: string | any;
  titulo:string = GeneralData.TITULO_CREAR_DATOS;
  buttonLabel:string = GeneralData.BTN_TEXT_GUARDAR;
  colection!: Colecciones;
  allProvincias=[{nombre:""}];
  allMunicipios=[""];
  allRegistros=[{nombre:""}];

  constructor(
    private _ganaderoService:GanaderosService,
    private fb: FormBuilder,
    private router:Router,
    private aRoute:ActivatedRoute,
    private _toastr:ToastrService
  ){
    this.crearGanadero = this.fb.group({
      nombre: ['',Validators.required],
      apellidos: ['',Validators.required],
      identificacion: ['', Validators.required],
      direccion: ['',Validators.required],
      folio: ['',[Validators.required]],
      telefono: [''],
      area: [''],
      registro:[''],
      entidad: [''],
      consejoPopula: [''],
      certificado:[''],
    })
    this.idEditar=this.aRoute.snapshot.paramMap.get('id');
    this.colection = new Colecciones();
  }
  ngOnInit(): void {
    this.datosEditables();
    this.allProvincias = this.colection.provincias;
  }
  cargarMunicipios(nombreProvincia:string){
    this.allMunicipios = this.colection.GetMunicipios(nombreProvincia);
  };
  cargarRegistros(){}

  guardarGanadero(){
    console.log(this.crearGanadero.value);
    const body:GanaderosRequestDto = this.crearGanadero.value;
    this._ganaderoService.Create(body).subscribe({
      next:(data:ApiResponse) =>{
        if(data.isSuccess)
          this._toastr.success(GeneralData.SUCCESS_CREATE_DATA,GeneralData.TITTLE_CREATE_NOTIFICATION);
        if(!data.isSuccess)
          this._toastr.warning(GeneralData.WARNING_CREATE_DATA,GeneralData.TITTLE_CREATE_NOTIFICATION);
      },
      error(err) {
        alert(GeneralData.ALERT_ERROR + err);
      },
    })
  };

  actualizarDatosGanadero() {
    this._ganaderoService.Update(this.idEditar,this.crearGanadero.value).subscribe({
      next:(data:ApiResponse) =>{
        if(data.isSuccess)
          this._toastr.success(GeneralData.SUCCESS_UPDATE_DATA,GeneralData.TITTLE_ACTUALIZAR_NOTIFICATION);
        if(!data.isSuccess)
          this._toastr.warning(GeneralData.WARNING_UPDATE_DATA,GeneralData.TITTLE_ACTUALIZAR_NOTIFICATION);
      },
      error(err) {
        alert(GeneralData.ALERT_ERROR + err);
      },
    })
  };

  datosEditables(){
    if(this.idEditar!=null){
      this.titulo = GeneralData.TITULO_ACTUALIZAR_DATOS;
      this.buttonLabel = GeneralData.BTN_TEXT_ACTUALIZAR;
      this._ganaderoService.Get(this.idEditar).subscribe({
        next:(data:ApiResponse) => {
          console.log(data);
          if(data.isSuccess){
            this.crearGanadero.patchValue(data.result);
            this.crearGanadero.controls['registerDate'].disable();
            this.crearGanadero.controls['folio'].disable();
          }
        },
        error(err) {
          alert(GeneralData.ALERT_ERROR + err);
        },
      })
    }
  };

  clicEditarCrear()
  {
    if(this.crearGanadero.valid){
      if(this.idEditar==null){
        this.guardarGanadero();
      }
      else{
        this.actualizarDatosGanadero();
      }
    }

  };

  get GetForm(){
    return this.crearGanadero.controls;
  }
}




