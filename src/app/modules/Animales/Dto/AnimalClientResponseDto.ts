
//CLASE DTO PARA PASAR PARAMETROS DE ANIMALES.

export interface AnimalClientResponseDto{
  id:Int32Array;            //TRES IDENFITICACIONES DIFERENTES

  identificador:string;

  folio:string;

  categoria:string;

  raza:string;

  color:string;

  fechaNacimiento:Date;

  areteElectronico:string;

  marcaFM:string;

  marcaFP:string;

  presillaDer?:string;

  presillaIzq?:string;

  fechaRegistro?:Date;
}
