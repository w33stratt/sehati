import { registerLocaleData } from '@angular/common';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import id from '@angular/common/locales/id';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NZ_I18N, id_ID } from 'ng-zorro-antd/i18n';
import { register as registerSwiper } from 'swiper/element/bundle';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CoreModule } from './core';
import { ErrorInterceptor } from './core/interceptors/error.interceptor';
import { TokenInterceptor } from './core/interceptors/token.interceptor';
import { OAuthModule } from './modules/oauth/oauth.module';
import { provideMatomo, withRouteData, withRouter } from 'ngx-matomo-client';
import { environment } from '@env/environment';
import { InMemoryScrollingOptions } from '@angular/router';

registerLocaleData(id);
registerSwiper();

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    CoreModule,
    OAuthModule,
  ],
  providers: [
    { provide: NZ_I18N, useValue: id_ID },
    { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
    provideMatomo(
      {
        siteId: 1,
        trackerUrl: environment.matomoUrl,
      },
      withRouter({ exclude: ['/callback'] }),
      withRouteData()
    )
  ],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule {}
