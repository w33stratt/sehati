import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { filter, map, switchMap, take, tap } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { StorageService } from '../services/storage.service';

@Injectable()
export class RoleGuard  {
  constructor(
    private router: Router,
    private authService: AuthService,
    private storageService: StorageService,
  ) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> {
    let roles = route.data['roles'] as Array<string>;
    let returnUrl = '/account/login' + (state.url ? '?returnUrl=' + state.url : '');
    let urlTree = this.router.parseUrl(returnUrl);

    return this.authService.canActivateProtectedRoute$.pipe(
      switchMap((canActivateProtectedRoute) => {
        return this.authService.isUserInRoles(roles).pipe(
          map(result => (result ? true : urlTree)),
          tap(result => {
            if (result !== true) {
              this.storageService.set('returnUrl', state.url);
            }
          }),
          take(1)
        );
      }),
      take(1)
    );
  }
}
