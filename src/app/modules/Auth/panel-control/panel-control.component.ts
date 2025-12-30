import { Component } from '@angular/core';


@Component({
  selector: 'app-panel-control',
  templateUrl: './panel-control.component.html',
  styleUrls: ['./panel-control.component.css']
})
export class PanelControlComponent {
  value:string="Desactivado";
  state:boolean=false;

  constructor(){

  }

  onClick(){
    this.state=true;
    this.value="Activate";
  }

}
