import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BusinessType } from "@app/core/models/gen/businessType";
import { NibStatus } from "@app/core/models/gen/nibStatus";
import { Region } from "@app/core/models/gen/region";
import { Query } from "@app/core/models/query";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { RegionService } from "@app/core/services/sehati/region.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { BehaviorSubject, ReplaySubject, Subject, debounceTime, takeUntil } from "rxjs";

@Component({
  selector: 'app-company-form',
  styleUrls: ['./company-form.component.less'],
  templateUrl: 'company-form.component.html'
})
export class CompanyFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  regionSearch$: ReplaySubject<string> = new ReplaySubject(1);

  companyForm: FormGroup;
  isSubmitting: boolean = false;

  NibStatus = NibStatus;
  BusinessType = BusinessType;

  regions: Region[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private sharedService: SharedService,
    private regionService: RegionService,
    private companyService: CompanyService,
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Daftar Perusahaan');
    this.companyForm = this.createCompanyForm(this.formBuilder);

    let companyId: string = this.route.snapshot.params['companyId'];
    companyId && this.companyService
      .getAsync(companyId, { queryType: 'full' })
      .subscribe(company => {
        this.companyForm.patchValue(company);
        this.onSearchRegion(company.region.name);
      });

    this.setupRegionSearch();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.companyForm.controls; }

  createCompanyForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      id: [null, []],
      nib: [null, [Validators.required]],
      name: [null, [Validators.required]],
      npwp: [null, [Validators.required]],
      nibStatus: [null, [Validators.required]],
      nibDate: [null, [Validators.required]],
      address: [null, [Validators.required]],
      businessType: [null, [Validators.required]],
      fkRegionId: [null, [Validators.required]],
    });
  }

  setupRegionSearch(): void {
    this.regionSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(keywords => {
        let query: Query = { types: [4], complete: true };
        if (keywords)
          query.keywords = keywords;

        this.regionService
          .getAllAsync(query)
          .subscribe(regions => {
            this.regions = regions;
          });
      });
  }

  onSubmit(): void {
    validateAllFormFields(this.companyForm);
    if (this.companyForm.invalid) { return; }

    this.isSubmitting = true;
    this.companyService
      .createOrUpdateAsync(this.companyForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.companyForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/company');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  onSearchRegion(keywords: string): void {
    this.regionSearch$.next(keywords);
  }

  back(): void {
    this.location.back();
  }
}