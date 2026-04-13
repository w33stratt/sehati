import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, take } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { EnvironmentService } from '../services/environment.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
    private router: Router,
    private authService: AuthService,
    private environmentService: EnvironmentService
  ) { }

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

    return next.handle(request).pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status === 401) {
          this.authService.isUserExpired()
            .pipe(take(1))
            .subscribe(isExpired => {
              if (isExpired) this.authService.logout();
              else this.router.navigateByUrl('/');
            });
        }

        return throwError(() => err);
      })
    );
  }
}
