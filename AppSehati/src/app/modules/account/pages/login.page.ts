import { Component, OnDestroy, OnInit } from '@angular/core';
import { Params, Router } from '@angular/router';
import { User } from '@app/core/models/user';
import { AuthService } from '@app/core/services/auth.service';
import { StorageService } from '@app/core/services/storage.service';
import { OAuthService } from 'angular-oauth2-oidc';
import { map, Observable, Subject, switchMap, take } from 'rxjs';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  user$: Observable<User>
  test$: Observable<Params>;
  sehatiAccessToken$: Observable<string>;
  djplAccessToken: string;

  constructor(
    private router: Router,
    private authService: AuthService,
    private oauthService: OAuthService,
    private storageService: StorageService,
  ) {}

  ngOnInit(): void {
    this.user$ = this.authService.getCurrentUser();
    this.test$ = this.authService.test$;
    this.sehatiAccessToken$ = this.authService.getAccessToken();
    this.djplAccessToken = this.oauthService.getAccessToken();
    
    if (this.user$) {
      this.router.navigate(['']);
    }
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  login() {
    this.authService.loginDjpl();   
  }

  logout() {
    this.authService.logout();
  }
}