export interface GanaderosResponseDto{
  id:Int16Array;

  folio:string;

  registerDate:Date;

  nombre:string;

  apellidos: string;

  identificacion:string;

  registro:string;

  consejoPopula:string;

  entidad:string;

  telefono?: string;

  certificado?:Int16Array;

  area?:Float32Array
}
