import { Injectable } from '@angular/core';
import { environment } from '@env/environment';

@Injectable()
export class EnvironmentService {
  private _environment: any;

  constructor() {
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

  public getServiceDwhUrl(): string {
    return this._environment.serviceDwhUrl;
  }

  public getSupersetUrl(): string {
    return this._environment.supersetUrl;
  }

  public getSecuredUrls(): string[] {
    return [
      this._environment.serviceSehatiUrl, 
      this._environment.servicePortalUrl,
      this._environment.serviceDwhUrl
    ];
  }

  public getCkanUrl(): string {
    return this._environment.ckanUrl;
  }

  public getOpenApiUrl(): string {
    if (this._environment.production)
      return 'assets/api/maritim-hub.json';
    else 
      return 'assets/api/maritim-hub.dev.json';
  }

  public getReCaptchaV3ClientKey(): string {
    return this._environment.reCaptchaClientKey
  }
}
