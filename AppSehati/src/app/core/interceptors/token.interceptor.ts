import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { EnvironmentService } from '../services/environment.service';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  constructor(
    public authService: AuthService,
    public environmentService: EnvironmentService
  ) { 
  }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let securedUrls = this.environmentService.getSecuredUrls();
    let found = false;

    for (let i = 0; i < securedUrls.length; i++) {
      if (request.url.startsWith(securedUrls[i])) {
        found = true;
        break;
      }
    }

    if (!found)
      return next.handle(request);

    return this.authService.getAccessToken()
      .pipe(switchMap(accessToken => {
        if (accessToken)
          request = request.clone({
            setHeaders: {
              Authorization: `Bearer ${accessToken}`
            }
          });

        return next.handle(request);
      }));
  }
}
