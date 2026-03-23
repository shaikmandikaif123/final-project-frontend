import { Injectable } from '@angular/core'
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router'
import { AuthService } from '../services/auth.service'
import { LoggerService } from '../services/logger.service'

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router,
    private logger: LoggerService
  ) {}

canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {

  console.log("AuthGuard running for:", state.url);
  console.log("Token:", this.authService.getToken());
  console.log("Authenticated:", this.authService.isAuthenticated());

  if (this.authService.isAuthenticated()) {
    return true;
  }

  this.router.navigate(['/login']);
  return false;

}

}