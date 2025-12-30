import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Colecciones } from 'src/app/shared/datos/collecciones';

//Clase componente Animal con el decorador @Component
// se define el fichero de estilos donde mostrara el componente y identificador
@Component({
  selector: 'app-crear-animales',
  templateUrl: './crear-animales.component.html',
  styleUrls: ['./crear-animales.component.css']
})

//Se define la logica del compenente
export class CrearAnimalesComponent implements OnInit {
  titulo = "REGISTRO DE ANIMALES";
  c:Colecciones;
  btnGuardar = "Guardar";
  fAnimal:FormGroup;
  idEditar:string|any = null;
  idBtn:string|any = null;
  isLoading:boolean=false;
  isSubmitted=false;
  iAnimal!: any;

  constructor(
    private _router:Router,
    private _aRouter:ActivatedRoute,
    private _toast:ToastrService,
  ){
    this.fAnimal = new FormGroup({
      areteElect: new FormControl('',[Validators.required, Validators.maxLength(10)]),
      categoria: new FormControl(''),
      color: new FormControl(''),
      fechaN: new FormControl(''),
      folio: new FormControl(''),
      idRegistro: new FormControl(''),
      marcaFM: new FormControl(''),
      marcaFP: new FormControl(''),
      presillaDer: new FormControl(''),
      presillaIzq: new FormControl(''),
      raza: new FormControl(''),
      propietario:new FormControl(''),
      fechaRegistro:new FormControl({value:'', disabled:true})
    });

    this.c = new Colecciones();
    this.idEditar = this._aRouter.snapshot.paramMap.get('id');
    this.idBtn = this._aRouter.snapshot.paramMap.get('idBtn');
  }
  ngOnInit(): void {
    this.datosEditables();
    this.fAnimal.patchValue({propietario:this.idEditar});
    this.fAnimal.controls['propietario'].disable();
  }

  clickEditarCrear(): void{
    if(this.idBtn==="0"){
      this.guardarDatos();
    }
    else{
      this.actualizarDatos();
    }
  }

  datosEditables(): void{}

  actualizarDatos(): void{}

  guardarDatos(): void{}
}
