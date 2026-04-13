import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { RoleGuard } from './guards/role.guard';
import { AuthService } from './services/auth.service';
import { EnvironmentService } from './services/environment.service';
import { ExcelService } from './services/excel.service';
import { SeoService } from './services/seo.service';
import { SharedService } from './services/shared.service';
import { AutoLoginRoleGuard } from './guards/auto-login-role.guard';
import { ExceptRoleGuard } from './guards/except-role.guard';

@NgModule({
  imports: [
  ],
  providers: [
    // Guards
    RoleGuard,
    ExceptRoleGuard,
    AutoLoginRoleGuard,

    // Core services
    CookieService,
    AuthService,
    SharedService,
    EnvironmentService,
    SeoService,
    ExcelService    
  ],
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {}
}
