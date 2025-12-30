import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { LocalStorageService } from '../services/local-storage.service';
import { AuthService } from '../services/auth.service';
import { SessionData } from '../interface/SessionData';
import { GeneralData } from 'src/app/shared/config/general-data';

@Injectable({
  providedIn: 'root'
})
export class AuthAdminRoleGuard implements CanActivate {
  constructor
  (
    private _localStorageService:LocalStorageService,
    private _authService:AuthService,
    private _router:Router
  )
  {

  }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    let sessionRole:string[] = this._localStorageService.GetRoles()
    let isAdmin:boolean = false;
    if(sessionRole.length == 0){
      this._router.navigate(["/login"]);
      return false;
    }
    sessionRole.forEach((element: string) => {
      if(element == GeneralData.ADMIN_ROLE){
        isAdmin = true;
      }
    });
    if(isAdmin==false)
    {
      this._localStorageService.RemoveSessionData();
      this._authService.RefreshSessionData(new SessionData());
      this._router.navigate(['/login'])
      alert(GeneralData.ADMIN_PERMIT_REQUIRED_MESSAGE);
    }
    return isAdmin;  
  }
  
}
