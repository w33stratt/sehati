import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

@Injectable()
export class ExceptRoleGuard  {
  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> {
    let roles = route.data['roles'] as Array<string>;
    let returnUrl = '/login' + (state.url ? '?returnUrl=' + state.url : '');
    let urlTree = this.router.parseUrl(returnUrl);

    return this.authService.isUserInRoles(roles).pipe(
      map(result => (result ? urlTree : true)),
      take(1)
    );
  }
}
