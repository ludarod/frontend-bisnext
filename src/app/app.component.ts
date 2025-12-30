import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './shared/services/auth.service';
import { Subscription } from 'rxjs';
import { SessionData } from './shared/interface/SessionData';
import { LocalStorageService } from './shared/services/local-storage.service';



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'IEG';
  Session:boolean = false;
  userName?: string;
  subscription:Subscription = new Subscription();
  constructor
  (
    private _authService:AuthService,
    private _locaStorageService:LocalStorageService,
    private _router:Router
  ){

  }
  ngOnInit(): void {
    this.subscription = this._authService.GetSessionStatus().subscribe({
      next:(data:SessionData)=>{
        this.Session = data.isLoggedIn;
        this.userName = data.userLogin?.name
      },
      error:(error:any)=>{

      }
    })
  }

  Logout(){
    this._locaStorageService.RemoveSessionData();
    this._authService.RefreshSessionData(new SessionData());
    this._router.navigate(['/login'])
  }
}
