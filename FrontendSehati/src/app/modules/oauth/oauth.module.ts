import { NgModule } from '@angular/core';
import { AuthModule, LogLevel } from 'angular-auth-oidc-client';
import { environment } from '@env/environment';
import { CallbackComponent } from './callback/callback.component';
import { OauthRoutingModule } from './oauth.routing';

@NgModule({
  declarations: [
    CallbackComponent
  ],
  imports: [
    OauthRoutingModule,
    AuthModule.forRoot({
      config:
      {
        configId: 'djpl-sso',
        authority: environment.dpjlAuthority,
        redirectUrl: window.location.origin + '/callback',
        postLogoutRedirectUri: window.location.origin,
        clientId: 'sehati',
        scope: 'openid profile email offline_access',
        responseType: 'code',
        silentRenew: true,
        useRefreshToken: true,
        secureRoutes: [environment.dpjlAuthority],
        ignoreNonceAfterRefresh: true,
        logLevel: LogLevel.Debug,
        historyCleanupOff: false
      }
    }),
  ],
  exports: [AuthModule], 
})
export class OAuthModule { }