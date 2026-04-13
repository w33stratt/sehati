import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "@app/core/services/auth.service";
import { OidcSecurityService } from "angular-auth-oidc-client";
import { CookieService } from "ngx-cookie-service";
import { Subject } from "rxjs";

@Component({
  selector: 'app-callback',
  template: '<div></div>'
})
export class CallbackComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  constructor(
    private router: Router,
    private authService: AuthService,
    private cookieService: CookieService,
    private oidcSecurityService: OidcSecurityService
  ) {
  }

  ngOnInit(): void {
    this.oidcSecurityService
      .checkAuth()
      .subscribe((res) => {       
        let returnUrl = this.cookieService.get('return-url');
        returnUrl && this.router.navigateByUrl(returnUrl);
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}