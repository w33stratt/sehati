import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Observable, of } from 'rxjs';
import { catchError, map, mergeMap, switchMap, take } from 'rxjs/operators';
import { User } from '../models/user';
import { AuthService } from '../services/auth.service';
import { StorageService } from '../services/storage.service';
import { OidcSecurityService } from 'angular-auth-oidc-client';

const jwt = new JwtHelperService();

@Injectable()
export class AutoLoginRoleGuard {
  constructor(
    private router: Router,
    private storageService: StorageService,
    private oidcSecurityService: OidcSecurityService,
    private authService: AuthService
  ) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> {
    let roles = route.data['roles'] as Array<string>;

    let isUserInRoles$ = (roles: string[]): Observable<boolean | UrlTree> => {
      return this.authService.isUserInRoles(roles).pipe(
        take(1),
        switchMap((isUserInRoles) => isUserInRoles
          ? this.storageService.get('returnUrl').pipe(map(returnUrl => ({ isUserInRoles, returnUrl })))
          : of('/').pipe(map(returnUrl => ({ isUserInRoles, returnUrl })))
        ),
        map(({ isUserInRoles, returnUrl }) => {
          let result = isUserInRoles ? true : this.router.parseUrl(returnUrl);
          return result;
        })
      );
    }

    let isAppAccessTokenValid$ = (accessToken: Observable<string>, userData$: Observable<any>): Observable<boolean> => {
      return accessToken.pipe(
        switchMap(accessToken => {
          console.log(accessToken);
          if (accessToken === null || accessToken === undefined || accessToken === '' || jwt.isTokenExpired(accessToken))
            return of(false);

          let user: User = jwt.decodeToken(accessToken);
          return userData$.pipe(
            take(1),
            map(userData => {
              if (!userData || user.username !== userData['preferred_username'])
                return false;
              return true;
            })
          );
        })
      )
    }

    return this.oidcSecurityService.isAuthenticated$.pipe(
      take(1),
      mergeMap(({ isAuthenticated }) => {
        if (isAuthenticated) {
          let appAccessToken = this.authService.getAccessToken();

          return isAppAccessTokenValid$(appAccessToken, this.oidcSecurityService.getUserData()).pipe(
            take(1),
            mergeMap((isAppAccessTokenValid) => {
              if (!isAppAccessTokenValid) {
                return this.oidcSecurityService
                  .getAccessToken()
                  .pipe(
                    switchMap((accessToken) => this.authService.login(accessToken, 'djpl')),
                    switchMap(() => isUserInRoles$(roles)),
                    catchError(() => of(this.router.parseUrl('/')))
                  );
              }

              if (isAppAccessTokenValid) {
                return isUserInRoles$(roles);
              }
            })
          );
        }

        if (!isAuthenticated) {
          this.storageService.set('returnUrl', '/');
          this.oidcSecurityService.authorize();
        }

        return of(isAuthenticated);
      })
    );
  }
}
