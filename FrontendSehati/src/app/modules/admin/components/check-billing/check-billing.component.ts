import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { KemenhubSimponiBillingStatusResponseDto } from '@app/core/models/gen/kemenhubSimponiBillingStatusResponseDto';
import { LayananTariffType } from '@app/core/models/gen/layananTariffType';
import { LayananType } from '@app/core/models/gen/layananType';
import { SimponiBilling } from '@app/core/models/gen/simponiBilling';
import { SimponiBillingService } from '@app/core/services/sehati/simponiBilling.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { forkJoin, Observable, Subject, takeUntil } from 'rxjs';

type DropdownOption = {
  key: string;
  value: string;
};

@Component({
  selector: 'app-check-billing',
  templateUrl: './check-billing.component.html',
  styleUrls: ['./check-billing.component.less'],
})
export class CheckBillingComponent implements OnInit {
  destroyed$: Subject<void> = new Subject();

  form: FormGroup;

  layananTypes: DropdownOption[];
  layananTariffTypes: DropdownOption[];

  isModalStatusBillingVisible = false;

  isLoading: boolean = false;
  isSystemPaid: boolean = false;
  isSimponiPaid: boolean = false;
  errorMessages: string[] = ['Harap isi semua field yang diperlukan'];

  constructor(
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private simponiBillingService: SimponiBillingService,
    private sharedService: SharedService,
    private notifikasi: NzNotificationService
  ) {
    this.setupLayananTypes();
    this.setupLayananTariffTypes();
    this.form = this.createForm(formBuilder);
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [null, [Validators.required]],
      layananType: [null, [Validators.required]],
      layananTariffType: [null, []],
      simponiBillingCode: [
        null,
        [Validators.required, Validators.pattern(/^\d+$/)],
      ],
    });

    return form;
  }

  ngOnInit(): void {
    this.reset();
    this.setQueryParamsListener();
    this.sharedService.setTitle('Cek Billing Status');

  }

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroyed$))
      .subscribe((params) => {
        let { id, layananType, layananTariffType, simponiBillingCode } = params;

        this.form.patchValue({
          id,
          layananType,
          layananTariffType,
          simponiBillingCode,
        });
      });
  }

  setupLayananTypes(): void {
    // convert enum to key value pair
    this.layananTypes = Object.keys(LayananType)
      .filter((key) => !isNaN(Number(key)))
      .map((key) => ({
        key,
        value: LayananType[key],
      }));
  }

  setupLayananTariffTypes(): void {
    // convert enum to key value pair
    this.layananTariffTypes = Object.keys(LayananTariffType)
      .filter((key) => !isNaN(Number(key)))
      .map((key) => ({
        key,
        value: LayananTariffType[key],
      }));
  }

  submit(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) {
      return;
    }

    this.isLoading = true;

    forkJoin([
      this.getSimponiBillingStatus$(),
      this.checkSimponiBillingStatus$(),
    ]).subscribe({
      next: ([simponiBillingStatus, systemBillingStatus]) => {
        this.isSimponiPaid = simponiBillingStatus.responseCode !== 'NP';
        this.isSystemPaid = systemBillingStatus.paidDate !== null;
        this.errorMessages = [];
        this.isLoading = false;
        this.showModalStatusBilling();
      },
      error: (error) => {
        this.isSystemPaid = null;
        this.isSimponiPaid = null;
        this.isLoading = false;
        this.billingStatusNotFound();
      },
    });
  }

  private billingStatusNotFound(): void {
    this.notifikasi.warning(
      'Peringatan',
      'Kode Billing tidak ditemukan, harap periksa kembali'
    );

    this.isLoading = false;
    this.isModalStatusBillingVisible = false;
    this.form.patchValue({
      simponiBillingCode: null,
    });
  }

  showModalStatusBilling(): void {
    this.isModalStatusBillingVisible = true;
  }

  handleOk(): void {
    this.isModalStatusBillingVisible = false;
  }

  handleCancel(): void {
    this.isModalStatusBillingVisible = false;
  }

  isPaid(simponiBilling: SimponiBilling | null): boolean {
    if (!simponiBilling) {
      return false;
    }
    return simponiBilling.paidDate !== null;
  }

  getSimponiBillingByCode$(): Observable<SimponiBilling> {
    return this.simponiBillingService.getByCode(
      this.form.value.simponiBillingCode
    );
  }

  getSimponiBillingStatus$(): Observable<KemenhubSimponiBillingStatusResponseDto> {
    return this.simponiBillingService.getBillingStatusAsync(
      this.form.value.simponiBillingCode
    );
  }

  checkSimponiBillingStatus$(): Observable<SimponiBilling> {
    return this.simponiBillingService.checkBillingStatusAsync({
      simponiBillingCode: this.form.value.simponiBillingCode,
      id: this.form.value.id,
      layananType: this.form.value.layananType,
      layananTariffType: this.form.value.layananTariffType,
    });
  }

  reset(): void {
    this.form.reset();
    this.isSystemPaid = false;
    this.isSimponiPaid = false;
    this.errorMessages = ['Harap isi semua field yang diperlukan'];
    this.isLoading = false;
  }
}
