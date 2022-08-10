import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const permission = route.data["permission"];
    if (this.authService.isLoggedIn() &&
      permission.only.includes(this.authService.getUserRole())) {
      return true;
    } else {
      console.log("You are not authorized to access the page");
      //this.router.navigateByUrl('/logout');
      return false; //this line has been added manually
    }
  }
}