import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AutoLoginRoleGuard } from '@app/core/guards/auto-login-role.guard';
import { BasePageComponent } from '@app/shared/components/base-page/base-page.component';
import { VerifyPaymentComponent } from './components/verify-payment.component';

export const routes: Routes = [
  {
    path: '',
    component: BasePageComponent,
    canActivate: [AutoLoginRoleGuard],
    data: { roles: ['all'] },
    children: [
      { path: 'verify/:billingInvoiceId', component: VerifyPaymentComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaymentRoutingModule {}
