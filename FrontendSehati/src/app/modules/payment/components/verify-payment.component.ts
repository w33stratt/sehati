import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-verify-payment',
  templateUrl: './verify-payment.component.html',
  styleUrls: ['./verify-payment.component.less'],
})
export class VerifyPaymentComponent implements OnInit {
  simponiBillingId: string;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.simponiBillingId = this.route.snapshot.params['billingInvoiceId'];
  }
}
