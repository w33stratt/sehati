import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared';
import { AccountRoutingModule } from './account.routing';
import { LoginComponent } from './components/login/login.component';

@NgModule({
  declarations: [
    LoginComponent,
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
