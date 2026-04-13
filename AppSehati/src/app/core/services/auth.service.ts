import { Injectable, NgZone } from '@angular/core';
import { Params, Router } from '@angular/router';
import { JwtHelperService } from "@auth0/angular-jwt";
import { App, URLOpenListenerEvent } from '@capacitor/app';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc';
import { BehaviorSubject, combineLatest, from, Observable, of, ReplaySubject } from 'rxjs';
import { filter, map, switchMap, take, tap } from 'rxjs/operators';
import { AuthHelper } from '../helpers/auth';
import { ClaimDto } from '../models/gen/claimDto';
import { User } from '../models/user';
import { EnvironmentService } from './environment.service';
import { AccountService } from './sehati/account.service';
import { StorageService } from './storage.service';
import { Browser } from '@capacitor/browser';

const jwt = new JwtHelperService();

@Injectable()
export class AuthService {
  private user$: BehaviorSubject<User> = new BehaviorSubject<User>(null);

  private _isDjplAuthenticated: boolean = false;
  private _isDjplAuthenticated$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(this._isDjplAuthenticated);

  public isDoneLoading$: ReplaySubject<boolean> = new ReplaySubject<boolean>();
  public canActivateProtectedRoute$: Observable<boolean> = combineLatest([
    this.isDoneLoading$
  ]).pipe(map(results => results.every(result => result)));

  public test$: BehaviorSubject<Params> = new BehaviorSubject<Params>(null);

  constructor(
    private router: Router,
    private zone: NgZone,
    private storageService: StorageService,
    private accountService: AccountService,
    private oauthService: OAuthService,
    private environmentService: EnvironmentService,
  ) {
    this.setupPlatformConfiguration();
    this.setupOauthConfig();
  }

  get isDjplAuthenticated$(): Observable<boolean> {
    return this._isDjplAuthenticated$.asObservable();
  }

  get isDjplAuthenticated(): boolean {
    return this._isDjplAuthenticated;
  }

  set isDjplAuthenticated(value: boolean) {
    this._isDjplAuthenticated = value;
    this._isDjplAuthenticated$.next(value);
  }

  public getCurrentUser(refresh: boolean = false): Observable<User> {
    if (!this.user$.value || refresh) {
      this.getAccessToken()
        .subscribe(accessToken => {
          this.loadUser(accessToken);
        });
    }

    return this.user$.asObservable();
  }

  public loadUser(accessToken: string): void {
    if (!accessToken)
      return;

    let payload = jwt.decodeToken(accessToken);
    if (payload) {
      payload.role = [].concat(payload.role);
      this.user$.next(payload);
    }
  }

  public getAccessToken(): Observable<string> {
    return this.storageService.get('accessToken');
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
    this.storageService.remove('accessToken');
  }


  public loginDjpl(): void {
    this.oauthService.initLoginFlow();
  }

  public login(accessToken: string, type: string): Observable<any> {
    return this.accountService
      .loginAsync({ accessToken: accessToken, type: type })
      .pipe(tap((res: any) => {
        if (res && res.data && res.data.accessToken) {
          let accessToken = res.data.accessToken;
          this.storageService.set('accessToken', accessToken);
          this.loadUser(accessToken);
        }
      }));
  }

  public logout(): void {
    this.clearCurrentUser();
    this.oauthService.logOut(true);
    this.router.navigateByUrl("/account/login");
  }

  public init(): void {
    this.initLoginFlow();
    this.oauthService.events
      .subscribe(eventResult => {
        console.debug("LibEvent", eventResult);
        this.isDjplAuthenticated = this.oauthService.hasValidAccessToken();
      })
  }

  public initLoginFlow(): void {
    from(this.oauthService.loadDiscoveryDocument()).pipe(
      switchMap(() => from(this.oauthService.tryLogin())),
      //tap((tryLoginResult) => { console.log("tryLogin", tryLoginResult); }),
      map((tryLoginResult) => this.oauthService.getAccessToken()),
      //tap((accessToken) => { console.log("accessToken", accessToken); }),
      switchMap((accessToken) => accessToken ? this.login(accessToken, 'djpl') : of(null)),
      switchMap(() => this.storageService.get('returnUrl')),
      take(1)
    ).subscribe({
      next: (returnUrl) => {
        this.isDoneLoading$.next(true);        
        if (returnUrl) {
          this.storageService.remove('returnUrl');
          this.router.navigateByUrl(returnUrl);
        }  
      },
      error: (error) => {
        this.isDoneLoading$.next(true);        
      }
    });
  }

  private setupPlatformConfiguration(): void {
    if (!this.environmentService.isMobile())
      return;

    App.addListener('appUrlOpen', (event: URLOpenListenerEvent) => {
      let url: URL | any = new URL(event.url);
      if (url['pathname'] !== "/account/login") {
        return;
      }

      this.zone.run(() => {
        const queryParams: Params = {};
        for (const [key, value] of url.searchParams.entries()) {
          queryParams[key] = value;
        }

        this.router.navigate([], { queryParams: queryParams, queryParamsHandling: 'merge' })
          .then(navigateResult => {
            this.initLoginFlow();
          })
          .catch(error => console.error(error));
      });
    })
  }

  private setupOauthConfig(): void {
    let isMobile = this.environmentService.isMobile();
    let authority = this.environmentService.getEnvironment().dpjlAuthority;

    let redirectUri = isMobile
      ? this.environmentService.getEnvironment().redirectUriAndroid
      : window.location.origin + '/account/login';

    let authConfig: AuthConfig = {
      issuer: authority,
      redirectUri: redirectUri, // needs to be a working universal link / url schema (setup in xcode)
      clientId: 'sehati-app',
      responseType: 'code',
      scope: 'openid profile email offline_access',
      revocationEndpoint: authority + "/protocol/openid-connect/revoke",
      showDebugInformation: true,
      requireHttps: false,
    }

    // if (isMobile) {
    //   authConfig.openUri = (uri: string) => {
    //     let url: URL | any = new URL(uri);
    //     url.searchParams.set('redirect_uri', redirectUri)
    //     Browser.open({ url: url.toString() });
    //   }
    // }

    this.oauthService.configure(authConfig);
  }
}
