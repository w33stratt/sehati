import { Pipe, PipeTransform } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Pipe({
  name: 'imgSecure'
})
export class SecureImagePipe implements PipeTransform {

  constructor(private http: HttpClient, private sanitizer: DomSanitizer) { }

  transform(url: string, fallbackUrl: string = '/assets/images/avatar.png'): Observable<SafeUrl | string> {
    return this.http
      .get(url, { responseType: 'blob' })
      .pipe(
        map((val: Blob) => this.sanitizer.bypassSecurityTrustUrl(URL.createObjectURL(val))),
        catchError((error: any) => of(fallbackUrl))
      );
  }
}