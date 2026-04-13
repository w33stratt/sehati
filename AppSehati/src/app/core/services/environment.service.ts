import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Platform } from '@ionic/angular';

@Injectable()
export class EnvironmentService {
  private _environment: any;

  constructor(
    private platform: Platform
  ) {
    this._environment = environment;
  }

  public getEnvironment() {
    return this._environment;
  }

  public getServiceSehatiUrl(): string {
    return this._environment.serviceSehatiUrl;
  }

  public getServicePortalUrl(): string {
    return this._environment.servicePortalUrl;
  }

  public getSecuredUrls(): string[] {
    return [this._environment.serviceSehatiUrl, this._environment.servicePortalUrl];
  }

  public getAuth(): any {
    return this._environment.auth;
  }

  public getReCaptchaV3ClientKey(): string {
    return this._environment.reCaptchaClientKey
  }

  public isMobile(): boolean {
    console.log(this.platform.platforms());
    return (this.platform.is('ios') || this.platform.is('android')) && !this.platform.is('mobileweb');
  }

  public isDesktop(): boolean {
    return this.platform.is('desktop');
  }
}
