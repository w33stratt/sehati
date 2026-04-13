import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { CookieService } from 'ngx-cookie-service';
import { Observable, of } from 'rxjs';
import { catchError, map, mergeMap, switchMap, take } from 'rxjs/operators';
import { User } from '../models/user';
import { AuthService } from '../services/auth.service';

const jwt = new JwtHelperService();

@Injectable()
export class AutoLoginRoleGuard {
  constructor(
    private router: Router,
    private cookieService: CookieService,
    private oidcSecurityService: OidcSecurityService,
    private authService: AuthService
  ) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> {
    let roles = route.data['roles'] as Array<string>;

    let isUserInRoles$ = (roles: string[]): Observable<boolean | UrlTree> => {
      return this.authService.isUserInRoles(roles).pipe(
        take(1),
        map((isUserInRoles) => {
          let returnUrl = isUserInRoles ? this.cookieService.get('return-url') : '/layanan/unauthorized';
          let result = isUserInRoles ? true : this.router.parseUrl(returnUrl);
          return result;
        })
      );
    }

    let isAppAccessTokenValid$ = (accessToken: string, userData$: Observable<any>) : Observable<boolean> => {      
      if (accessToken === null || accessToken === undefined || accessToken === '' || jwt.isTokenExpired(accessToken))
        return of(false);      

      let user: User = jwt.decodeToken(accessToken);
      return userData$.pipe(
        take(1),
        map(userData => {
          if (!userData || user.username !== userData['preferred_username'] )
            return false;
          return true;
        })
      );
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
          this.cookieService.set('return-url', state.url, 30, '/');
          this.oidcSecurityService.authorize();
        }

        return of(isAuthenticated);
      })
    );
  }
}
