import { Location } from "@angular/common";
import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { Company } from "@app/core/models/gen/company";
import { LayananType } from "@app/core/models/gen/layananType";
import { Tersus } from "@app/core/models/gen/tersus";
import { AuthService } from "@app/core/services/auth.service";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { PemindahanTersusService } from "@app/core/services/sehati/pemindahanTersus.service";
import { TersusService } from "@app/core/services/sehati/tersus.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Observable, ReplaySubject, Subject, debounceTime, filter, map, takeUntil } from "rxjs";

@Component({
  selector: 'app-pemindahan-tersus-form',
  templateUrl: './pemindahan-tersus-form.component.html',
  styleUrl: './pemindahan-tersus-form.component.less'
})
export class PemindahanTersusFormComponent implements OnInit, OnDestroy {
  @Output() updatePemindahanTersus: EventEmitter<void> = new EventEmitter<void>();

  destroyed$: Subject<void> = new Subject();
  companySearch$: ReplaySubject<string> = new ReplaySubject(1);

  pemindahanTersusForm: FormGroup;
  isSubmitting: boolean = false;

  feasibleTersuses: Tersus[] = [];
  companies: Company[] = [];

  constructor(
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private pemindahanTersusService: PemindahanTersusService,
    private authService: AuthService,
    private sharedService: SharedService,
    private tersusService: TersusService,
    private companyService: CompanyService
  ) {
    this.pemindahanTersusForm = this.createPemindahanTersusForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Pemindahan Terminal Khusus');
    this.setupCompanyIdListener();
    this.setupCompanySearch();
    this.fetchAllFeasibleTersus();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.pemindahanTersusForm.controls; }

  createPemindahanTersusForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      fkTersusId: [null, [Validators.required]],
    });

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.pemindahanTersusForm);
    if (this.pemindahanTersusForm.invalid)
      return;

    this.isSubmitting = true;
    this.pemindahanTersusService
      .createAsync(this.pemindahanTersusForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.pemindahanTersusForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.updatePemindahanTersus.next();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  fetchAllFeasibleTersus$(): Observable<Tersus[]> {
    return this.tersusService.getAllFeasibleAsync(LayananType.BaPenyesuaianTersus);
  }

  fetchAllFeasibleTersus(): void {
    this.fetchAllFeasibleTersus$()
      .subscribe((tersuses) => {
        this.feasibleTersuses = tersuses;
      });
  }

  onSearchCompany(keywords: string): void {
    if (!keywords || keywords.length < 3) { return; }
    this.companySearch$.next(keywords);
  }

  setupCompanyIdListener(): void {
    this.authService
      .getCurrentUser()
      .pipe(
        map(user => user.nib),
        filter(nib => !!nib),
        takeUntil(this.destroyed$)
      ).subscribe(nib => {
        this.pemindahanTersusForm.get('fkOwnerId').patchValue(nib);
      });
  }

  setupCompanySearch(): void {
    this.companySearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(keywords => {
        this.companyService
          .getAllCompactAsync({ keywords: keywords })
          .subscribe(companies => {
            this.companies = companies;
          });
      });
  }

  back(): void {
    this.location.back();
  }
}
