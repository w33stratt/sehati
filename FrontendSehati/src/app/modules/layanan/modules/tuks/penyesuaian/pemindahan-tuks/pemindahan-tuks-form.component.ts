import { Location } from "@angular/common";
import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { Company } from "@app/core/models/gen/company";
import { LayananType } from "@app/core/models/gen/layananType";
import { Tuks } from "@app/core/models/gen/tuks";
import { AuthService } from "@app/core/services/auth.service";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { PemindahanTuksService } from "@app/core/services/sehati/pemindahanTuks.service";
import { TuksService } from "@app/core/services/sehati/tuks.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Observable, ReplaySubject, Subject, debounceTime, filter, map, takeUntil } from "rxjs";

@Component({
  selector: 'app-pemindahan-tuks-form',
  templateUrl: './pemindahan-tuks-form.component.html',
  styleUrl: './pemindahan-tuks-form.component.less'
})
export class PemindahanTuksFormComponent implements OnInit, OnDestroy {
  @Output() updatePemindahanTuks: EventEmitter<void> = new EventEmitter<void>();

  destroyed$: Subject<void> = new Subject();
  companySearch$: ReplaySubject<string> = new ReplaySubject(1);

  pemindahanTuksForm: FormGroup;
  isSubmitting: boolean = false;

  feasibleTukses: Tuks[] = [];
  companies: Company[] = [];

  constructor(
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private pemindahanTuksService: PemindahanTuksService,
    private authService: AuthService,
    private sharedService: SharedService,
    private tuksService: TuksService,
    private companyService: CompanyService
  ) {
    this.pemindahanTuksForm = this.createPemindahanTuksForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Pemindahan Terminal Untuk Kepentingan Sendiri');
    this.setupCompanyIdListener();
    this.setupCompanySearch();
    this.fetchAllFeasibleTuks();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.pemindahanTuksForm.controls; }

  createPemindahanTuksForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      fkTuksId: [null, [Validators.required]],
    });

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.pemindahanTuksForm);
    if (this.pemindahanTuksForm.invalid)
      return;

    this.isSubmitting = true;
    this.pemindahanTuksService
      .createAsync(this.pemindahanTuksForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.pemindahanTuksForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.updatePemindahanTuks.next();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  fetchAllFeasibleTuks$(): Observable<Tuks[]> {
    return this.tuksService.getAllFeasibleAsync(LayananType.BaPenyesuaianTuks);
  }

  fetchAllFeasibleTuks(): void {
    this.fetchAllFeasibleTuks$()
      .subscribe((tukses) => {
        this.feasibleTukses = tukses;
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
        this.pemindahanTuksForm.get('fkOwnerId').patchValue(nib);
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
