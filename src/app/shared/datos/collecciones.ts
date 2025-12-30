import { Provincia } from "../interface/Provincia";

export class Colecciones{
  public categorias!: string[];
  public razas!: string[];
  public colores!:string[];
  public provincias!:Provincia[];
   

  public constructor(){
    this.categorias=["Añojo","Añoja","Buey","Novilla","Novillo","Ternera","Ternero","Torete",
                     "Toro de ceba","Vaca"];
    this.razas=['Criolla'];
    this.colores=["Blanco","Negro","Osco","Bermejo","Acerado","Amarillo","Negro con pintas Blancas",
                  "Pinto","Alazan","Sardo Negro","Pinto Bermejo","Albino","Blaco con pintas Negras",
                  "Moro","Acerado con viso Bermejo","Bermejo Indio","Bermejo Lavado","Bermejo Claro",
                  "Bayo","Blanco Acerado","Blacon con pintas Rojas","Rojo","Rojo con pintas blancas",
                  "Sardo Mora"];
    this.provincias =
    [{
      "id": "1",
      "nombre": 'Pinar del Río',
      "municipios":["Consolación del Sur", "Guane", "La Palma", "Los Palacios", "Mantua", "Minas de Matahambre", "Pinar del Río", "San Juan y Martínez", "San    Luis", "Sandino", "Viñales"]
     },
      
     {
      "id": "2",
      "nombre": 'Artemisa',
      "municipios":["Alquízar", "Artemisa", "Bauta", "Caimito", "Guanajay", "Güira de Melena", "Mariel", "San Antonio de los Baños", "Bahía Honda", "San Cristóbal", "Candelaria"]
     }, 
     {
      "id": "3",
      "nombre": 'Mayabeque',
      "municipios":["Batabanó", "Bejucal", "Güines", "Jaruco", "Madruga", "Melena del Sur", "Nueva Paz", "Quivicán", "San José de las Lajas", "San Nicolás de Bari", "Santa Cruz del Norte"]
     },
     {
      "id": "4",
      "nombre": 'La Habana',
      "municipios":["Arroyo Naranjo", "Boyeros", "Centro Habana", "Cerro", "Cotorro", "Diez de Octubre", "Guanabacoa", "Habana del Este", "Habana Vieja", "La Lisa", "Marianao", "Playa", "Plaza", "Regla", "San Miguel del Padrón"]
     },
     {
      "id": "5",
      "nombre": 'Matanzas',
      "municipios":["Calimete", "Cárdenas", "Ciénaga de Zapata", "Colón", "Jagüey Grande", "Jovellanos", "Limonar", "Los Arabos", "Martí", "Matanzas", "Pedro Betancourt", "Perico", "Unión de Reyes"]
     },
     {
      "id": "6",
      "nombre": 'Cienfuegos',
      "municipios":["Abreus", "Aguada de Pasajeros", "Cienfuegos", "Cruces", "Cumanayagua", "Palmira", "Rodas", "Santa Isabel de las Lajas"]
     },
     {
      "id": "7",
      "nombre": 'Villa Clara',
      "municipios":["Caibarién", "Camajuaní", "Cifuentes", "Corralillo", "Encrucijada", "Manicaragua", "Placetas", "Quemado de Güines", "Ranchuelo", "Remedios", "Sagua la Grande", "Santa Clara", "Santo Domingo"]
     },
     {
      "id": "8",
      "nombre": 'Sancti Spíritus',
      "municipios":["Cabaigúan", "Fomento", "Jatibonico", "La Sierpe", "Sancti Spíritus", "Taguasco", "Trinidad", "Yaguajay"]
     },
     {
      "id": "9",
      "nombre": 'Ciego de Ávila',
      "municipios":["Ciro Redondo", "Baraguá", "Bolivia", "Chambas", "Ciego de Ávila", "Florencia", "Majagua", "Morón", "Primero de Enero", "Venezuela"]
     },
     {
      "id": "10",
      "nombre": 'Camagüey',
      "municipios":["Camagüey", "Carlos Manuel de Céspedes", "Esmeralda", "Florida", "Guaimaro", "Jimagüayú", "Minas", "Najasa", "Nuevitas", "Santa Cruz del Sur", "Sibanicú", "Sierra de Cubitas", "Vertientes"]
     },
     {
      "id": "11",
      "nombre": 'Las Tunas',
      "municipios":["Amancio Rodríguez", "Colombia", "Jesús Menéndez", "Jobabo", "Las Tunas", "Majibacoa", "Manatí", "Puerto Padre"]
     },
     {
      "id": "12",
      "nombre": 'Holguín',
      "municipios":["Antilla", "Báguanos", "Banes", "Cacocum", "Calixto García", "Cueto", "Frank País", "Gibara", "Holguín", "Mayarí", "Moa", "Rafael Freyre", "Sagua de Tánamo", "Urbano Noris"]
     },
     {
      "id": "13",
      "nombre": 'Santiago de Cuba',
      "municipios":["Contramaestre", "Guamá", "Julio Antonio Mella", "Palma Soriano", "San Luis", "Santiago de Cuba", "Segundo Frente", "Songo la Maya", "Tercer Frente"]
     },
     {
      "id": "14",
      "nombre": 'Guantánamo',
      "municipios":["Baracoa", "Caimanera", "El Salvador", "Guantánamo", "Imías", "Maisí", "Manuel Tames", "Niceto Pérez", "San Antonio del Sur", "Yateras"]
     },
     {
      "id": "15",
      "nombre": 'Isla de la Juventud',
      "municipios":[]
     },
     {
      "id":"16",
      "nombre":"Granma",
      "municipios": ["Bartolomé Masó", "Bayamo", "Buey Arriba", "Campechuela", "Cauto Cristo", "Guisa", "Jiguaní", "Manzanillo", "Media Luna", "Niquero", "Pilón", "Río Cauto", "Yara"]
    }]
  }

  public GetMunicipios(nombreProvincia:string){
    var municipios!:string[];
    this.provincias.forEach(element => {
      if(element.nombre==nombreProvincia)
          municipios = element.municipios;
    });
    return municipios;
  }
}
