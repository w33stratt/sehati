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
import { Tuks } from "@app/core/models/gen/tuks";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";
import { AuthService } from "@app/core/services/auth.service";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { PortService } from "@app/core/services/sehati/port.service";
import { RegionService } from "@app/core/services/sehati/region.service";
import { SatuanKerjaService } from "@app/core/services/sehati/satuanKerja.service";
import { TuksTemporaryService } from "@app/core/services/sehati/tuksTemporary.service";
import { SharedService } from "@app/core/services/shared.service";
import { documentValidator } from "@app/core/validators/document.validator";
import { getAllTuksDocumentTypesForTemporary } from "@app/modules/layanan/configs/tuks/tuks-document.config";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Observable, ReplaySubject, Subject, debounceTime, filter, forkJoin, map, switchMap, takeUntil } from "rxjs";
import { EnableTuksPropertyForTemporary, createTuksTemporaryForm } from "../components/tuks-form";

@Component({
  selector: 'app-tuks-temporary-form',
  templateUrl: './tuks-temporary-form.component.html',
  styleUrl: './tuks-temporary-form.component.less'
})
export class TuksTemporaryFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  form: FormGroup;
  LayananType = LayananType;
  isSubmitting: boolean = false;

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  tuks: Tuks;
  updateTuks$: ReplaySubject<Tuks> = new ReplaySubject(1);
  tuksEnabledProperty: number = EnableTuksPropertyForTemporary;
  tuksDocumentTypes: TuksDocumentType[] = getAllTuksDocumentTypesForTemporary();

  SehatiRole = SehatiRole;

  fetchDependencies$ = (tuks: Tuks) => forkJoin([
    this.fetchPort$(tuks.fkPortId),
    this.fetchRegion$(tuks.fkRegionId),
    this.fetchRegion$(tuks.fkProjectRegionId),
    this.fetchSatuanKerja$(tuks.fkPortAuthorityId),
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
    private tuksTemporaryService: TuksTemporaryService,
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Tuks Sementara');
    this.form = this.createForm(this.formBuilder);

    let id = parseInt(this.route.snapshot.params['tuksTemporaryId']);
    id && this.fetchTuksTemporary(id);

    this.setupCompanySearch();
    this.setupCompanyIdListener();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.form.controls; }
  get tuksForm() { return this.form.get('tuksData') as FormGroup; }

  createForm(formBuilder: FormBuilder): FormGroup {
    let tuksForm = createTuksTemporaryForm(formBuilder);
    tuksForm.get('documents').setValidators([documentValidator<TuksDocumentType>(this.tuksDocumentTypes)]);

    let form = formBuilder.group({
      id: [0, []],
      layananType: [null, [Validators.required]],
      data: [null, []],
      fkCompanyId: [null, [Validators.required]],

      // CUSTOM PROPERTY
      tuksData: tuksForm,
    });

    form.get('fkCompanyId').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(companyId => {
        let company = this.companies.find(e => e.id === companyId);
        if (!company) {
          this.selectedCompany = null;
          tuksForm.get('fkCompanyId').patchValue(null);
          tuksForm.get('fkOwnerId').patchValue(null);
        } else {
          this.selectedCompany = company;
          tuksForm.get('fkCompanyId').patchValue(company.id as any);
          tuksForm.get('fkOwnerId').patchValue(company.id as any);
        }
      });

    return form;
  }

  fetchTuksTemporary(id: number): void {
    let tuksTemporary$ = this.tuksTemporaryService.getAsync(id);
    tuksTemporary$.pipe(
      switchMap(entity => {
        let tuks = JSON.parse(entity.data) as Tuks;
        return this.fetchDependencies$(tuks).pipe(map(dependencies => {
          return {
            entity: entity,
            tuks: tuks,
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

      let tuks = data.tuks;
      tuks.port = data.port;
      tuks.region = data.region;
      tuks.projectRegion = data.projectRegion;
      tuks.portAuthority = data.portAuthority;

      this.tuksForm.patchValue(tuks);
      this.updateTuks$.next(tuks);
      this.tuks = tuks;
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
        this.tuksForm.get('fkCompanyId').patchValue(company.id);
        this.tuksForm.get('fkOwnerId').patchValue(company.id);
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
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.companySearch$.next(keywords);
  }

  onSubmit(): void {
    validateAllFormFields(this.form);
    getFormValidationErrors(this.form);
    if (this.form.invalid)
      return;

    this.isSubmitting = true;

    let formValue = this.form.value;
    formValue.data = JSON.stringify(this.tuksForm.value);
    this.tuksTemporaryService
      .createOrUpdateAsync(formValue)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.form.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/layanan/tuks/temporary');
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