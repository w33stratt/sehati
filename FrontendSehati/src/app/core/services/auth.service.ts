import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { JwtHelperService } from "@auth0/angular-jwt";
import { CookieService } from 'ngx-cookie-service';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { AuthHelper } from '../helpers/auth';
import { ClaimDto } from '../models/gen/claimDto';
import { SehatiRole } from '../models/gen/sehatiRole';
import { User } from '../models/user';
import { AccountService } from './sehati/account.service';
import { OidcSecurityService } from 'angular-auth-oidc-client';

const jwt = new JwtHelperService();

@Injectable()
export class AuthService {
  private user$: BehaviorSubject<User> = new BehaviorSubject<User>(null);

  constructor(
    private router: Router,
    private accountService: AccountService,
    private cookieService: CookieService,
    private oidcSecurityService: OidcSecurityService
  ) {
  }

  public getCurrentUser(refresh: boolean = false): Observable<User> {
    if (!this.user$.value || refresh) {
      let accessToken = this.getAccessToken();
      if (accessToken) {
        let payload = jwt.decodeToken(accessToken);
        if (payload) {
          if (Array.isArray(payload.role))
            payload.role = [].concat(payload.role);
          else if (payload.role)
            payload.role = [payload.role];
          else
            payload.role = [];
          this.user$.next(payload);
        }
      }
    }

    return this.user$.asObservable();
  }

  public getAccessToken(): string {
    return this.cookieService.get('accessToken');
  }

  public isUserHasClaims(claims: ClaimDto | ClaimDto[]): Observable<boolean> {
    return this.getCurrentUser().pipe(
      map(user => user ? AuthHelper.hasClaims(user, claims) : false)
    );
  }

  public isUserInRoles(roles: string | string[]): Observable<boolean> {
    return this.getCurrentUser().pipe(
      map(user => user ? AuthHelper.isInRoles(user, roles) : false)
    );
  }

  public isUserExpired(): Observable<boolean> {
    return this.getCurrentUser().pipe(map(user => {
      if (!user)
        return true;
      let now = Date.now() / 1000;
      return now > user.exp;
    }));
  }

  public clearCurrentUser(): void {
    this.user$.next(null);
  }

  public login(accessToken: string, type: string): Observable<any> {
    return this.accountService
      .loginAsync({ accessToken: accessToken, type: type })
      .pipe(tap((res: any) => {
        if (res && res.data && res.data.accessToken)
          this.cookieService.set('accessToken', res.data.accessToken, 30, '/');
      }));
  }

  public logout(isLocal: boolean = true): void {
    this.cookieService.deleteAll('/');
    this.clearCurrentUser();

    if (isLocal)
      this.oidcSecurityService.logoffLocal('djpl-sso');
    else {
      this.oidcSecurityService
        .logoffAndRevokeTokens('djpl-sso')
        .subscribe();
    }

    this.router.navigateByUrl("/");
  }
}
