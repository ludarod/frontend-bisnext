import { GanaderosResponseDto } from "src/app/modules/Ganadero/Dto/ganaderosResponseDto";

export interface ApiResponse{
  errorMessages:string[];
  isSuccess:boolean;
  result:any;
  statusCode:string;
}
