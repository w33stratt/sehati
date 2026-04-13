import { Component, Input, input, OnInit } from '@angular/core';
import { KemenhubSimponiBillingStatusResponseDto } from '@app/core/models/gen/kemenhubSimponiBillingStatusResponseDto';
import { SimponiBillingService } from '@app/core/services/sehati/simponiBilling.service';

@Component({
  selector: 'app-check-billing-status',
  templateUrl: './check-billing-status.component.html',
  styleUrls: ['./check-billing-status.component.less'],
})
export class CheckBillingStatusComponent implements OnInit {
  @Input() simponiBillingId: string;

  isLoading: boolean;
  responseObj: KemenhubSimponiBillingStatusResponseDto;
  errorMessage: string;

  successMessage: string =
    'Terimakasih sudah melakukan pembayaran, permintaan anda berhasil dibuat';
  failureMessage: string =
    'Mohon maaf permintaan anda tidak dapat terpenuhi, silahkan cek kembali';

  constructor(private simponiBillingService: SimponiBillingService) {}

  ngOnInit(): void {
    this.isLoading = true;

    this.simponiBillingService
      .getBillingStatusAsync(this.simponiBillingId)
      .subscribe({
        next: (response) => {
          this.isLoading = false;
          this.responseObj = response;
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = 'Permintaan Tidak Berhasil Diproses';
        },
      });
  }
}
