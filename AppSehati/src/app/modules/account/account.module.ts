import { NgModule } from '@angular/core';
import { AccountRoutingModule } from './account.routing';
import { LoginPage } from './pages/login.page';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    LoginPage
  ],
  imports: [    
    SharedModule,
    AccountRoutingModule
  ],
  exports: [
  ],
  providers: [],
})
export class AccountModule {}
