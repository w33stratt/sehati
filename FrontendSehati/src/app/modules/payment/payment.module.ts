import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared';
import { PaymentRoutingModule } from './payment.routing';
import { VerifyPaymentComponent } from './components/verify-payment.component';
import { SharedLayananModule } from '../shared-layanan/shared-layanan.module';

@NgModule({
  declarations: [VerifyPaymentComponent],
  imports: [SharedModule, PaymentRoutingModule, SharedLayananModule],
  exports: [],
  providers: [],
})
export class PaymentModule {}
