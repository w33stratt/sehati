import { NgModule, Optional, SkipSelf } from '@angular/core';
import { RoleGuard } from './guards/role.guard';
import { AuthService } from './services/auth.service';
import { EnvironmentService } from './services/environment.service';
import { SeoService } from './services/seo.service';
import { SharedService } from './services/shared.service';

@NgModule({
  imports: [
  ],
  providers: [
    // Guards
    RoleGuard,
    //AutoLoginRoleGuard,

    // Core services
    AuthService,
    SharedService,
    EnvironmentService,
    SeoService,
  ],
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {}
}
