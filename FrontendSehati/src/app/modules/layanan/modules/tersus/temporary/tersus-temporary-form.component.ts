import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { getFormValidationErrors, validateAllFormFields } from "@app/core/helpers/form";
import { Company } from "@app/core/models/gen/company";
import { LayananType } from "@app/core/models/gen/layananType";
import { Port } from "@app/core/models/gen/port";
import { Region } from "@app/core/models/gen/region";
import { SatuanKerja } from "@app/core/models/gen/satuanKerja";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Tersus } from "@app/core/models/gen/tersus";
import { TersusDocumentType } from "@app/core/models/gen/tersusDocumentType";
import { AuthService } from "@app/core/services/auth.service";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { PortService } from "@app/core/services/sehati/port.service";
import { RegionService } from "@app/core/services/sehati/region.service";
import { SatuanKerjaService } from "@app/core/services/sehati/satuanKerja.service";
import { TersusTemporaryService } from "@app/core/services/sehati/tersusTemporary.service";
import { SharedService } from "@app/core/services/shared.service";
import { documentValidator } from "@app/core/validators/document.validator";
import { getAllTersusDocumentTypesForTemporary } from "@app/modules/layanan/configs/tersus/tersus-document.config";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Observable, ReplaySubject, Subject, debounceTime, filter, forkJoin, map, switchMap, takeUntil } from "rxjs";
import { EnableTersusPropertyForTemporary, createTersusTemporaryForm } from "../components/tersus-form";

@Component({
  selector: 'app-tersus-temporary-form',
  templateUrl: './tersus-temporary-form.component.html',
  styleUrl: './tersus-temporary-form.component.less'
})
export class TersusTemporaryFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  form: FormGroup;
  LayananType = LayananType;
  isSubmitting: boolean = false;

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  tersus: Tersus;
  updateTersus$: ReplaySubject<Tersus> = new ReplaySubject(1);
  tersusEnabledProperty: number = EnableTersusPropertyForTemporary;
  tersusDocumentTypes: TersusDocumentType[] = getAllTersusDocumentTypesForTemporary();

  SehatiRole = SehatiRole;

  fetchDependencies$ = (tersus: Tersus) => forkJoin([
    this.fetchPort$(tersus.fkPortId),
    this.fetchRegion$(tersus.fkRegionId),
    this.fetchRegion$(tersus.fkProjectRegionId),
    this.fetchSatuanKerja$(tersus.fkPortAuthorityId),
  ]);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private sharedService: SharedService,
    private authService: AuthService,
    private regionService: RegionService,
    private portService: PortService,
    private satuanKerjaService: SatuanKerjaService,
    private companyService: CompanyService,
    private tersusTemporaryService: TersusTemporaryService,
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Tersus Sementara');
    this.form = this.createForm(this.formBuilder);

    let id = parseInt(this.route.snapshot.params['tersusTemporaryId']);
    id && this.fetchTersusTemporary(id);

    this.setupCompanySearch();
    this.setupCompanyIdListener();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.form.controls; }
  get tersusForm() { return this.form.get('tersusData') as FormGroup; }

  createForm(formBuilder: FormBuilder): FormGroup {
    let tersusForm = createTersusTemporaryForm(formBuilder);
    tersusForm.get('documents').setValidators([documentValidator<TersusDocumentType>(this.tersusDocumentTypes)]);

    let form = formBuilder.group({
      id: [0, []],
      layananType: [null, [Validators.required]],
      data: [null, []],
      fkCompanyId: [null, [Validators.required]],

      // CUSTOM PROPERTY
      tersusData: tersusForm,
    });

    form.get('fkCompanyId').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(companyId => {
        let company = this.companies.find(e => e.id === companyId);
        if (!company) {
          this.selectedCompany = null;
          tersusForm.get('fkCompanyId').patchValue(null);
          tersusForm.get('fkOwnerId').patchValue(null);
        } else {
          this.selectedCompany = company;
          tersusForm.get('fkCompanyId').patchValue(company.id as any);
          tersusForm.get('fkOwnerId').patchValue(company.id as any);
        }
      });

    return form;
  }

  fetchTersusTemporary(id: number): void {
    let tersusTemporary$ = this.tersusTemporaryService.getAsync(id);
    tersusTemporary$.pipe(
      switchMap(entity => {
        let tersus = JSON.parse(entity.data) as Tersus;
        return this.fetchDependencies$(tersus).pipe(map(dependencies => {
          return {
            entity: entity,
            tersus: tersus,
            port: dependencies[0],
            region: dependencies[1],
            projectRegion: dependencies[2],
            portAuthority: dependencies[3],
          }
        }));
      })
    ).subscribe(data => {
      let entity = data.entity;
      this.companies = [entity.company];
      this.form.patchValue(entity);

      let tersus = data.tersus;
      tersus.port = data.port;
      tersus.region = data.region;
      tersus.projectRegion = data.projectRegion;
      tersus.portAuthority = data.portAuthority;

      this.tersusForm.patchValue(tersus);
      this.updateTersus$.next(tersus);
      this.tersus = tersus;
    });
  }

  setupCompanySearch(): void {
    this.companySearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(keywords => {
        this.companyService
          .getAllAsync({ queryType: 'full', keywords: keywords })
          .subscribe(companies => {
            this.companies = companies;
          });
      });
  }

  setupCompanyIdListener(): void {
    this.authService
      .getCurrentUser()
      .pipe(
        map(user => user.nib),
        filter(nib => !!nib),
        takeUntil(this.destroyed$)
      ).subscribe(nib => {
        this.fetchCompany(nib);
      });
  }

  fetchCompany(id: string): void {
    this.companyService
      .getAsync(id, { queryType: 'full' })
      .subscribe(company => {
        this.companies = [company];
        this.form.get('fkCompanyId').patchValue(company.id);
        this.tersusForm.get('fkCompanyId').patchValue(company.id);
        this.tersusForm.get('fkOwnerId').patchValue(company.id);
      });
  }

  fetchPort$(id: string): Observable<Port> {
    return this.portService.getAsync(id, { queryType: 'region' });
  }

  fetchRegion$(id: string): Observable<Region> {
    return this.regionService.getAsync(id, { types: [4], queryType: 'complete' });
  }

  fetchSatuanKerja$(id: string): Observable<SatuanKerja> {
    return this.satuanKerjaService.getAsync(id);
  }

  onSearchCompany(keywords: string): void {
    if (!keywords || keywords.length < 3) { return; }
    this.companySearch$.next(keywords);
  }

  onSubmit(): void {
    validateAllFormFields(this.form);
    getFormValidationErrors(this.form);
    if (this.form.invalid)
      return;

    this.isSubmitting = true;

    let formValue = this.form.value;
    formValue.data = JSON.stringify(this.tersusForm.value);
    this.tersusTemporaryService
      .createOrUpdateAsync(formValue)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.form.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/layanan/tersus/temporary');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  back(): void {
    this.router.navigate(['../'], { relativeTo: this.route });
  }  
}