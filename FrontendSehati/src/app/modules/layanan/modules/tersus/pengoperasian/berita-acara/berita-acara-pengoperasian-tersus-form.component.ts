import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPengoperasianTersusDocument } from "@app/core/models/gen/beritaAcaraPengoperasianTersusDocument";
import { BeritaAcaraPengoperasianTersusDocumentType } from "@app/core/models/gen/beritaAcaraPengoperasianTersusDocumentType";
import { Company } from "@app/core/models/gen/company";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { LayananType } from "@app/core/models/gen/layananType";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Tersus } from "@app/core/models/gen/tersus";
import { TersusDocumentType } from "@app/core/models/gen/tersusDocumentType";
import { Upload } from "@app/core/models/gen/upload";
import { AuthService } from "@app/core/services/auth.service";
import { BeritaAcaraPengoperasianTersusService } from "@app/core/services/sehati/beritaAcaraPengoperasianTersus.service";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { TersusService } from "@app/core/services/sehati/tersus.service";
import { SharedService } from "@app/core/services/shared.service";
import { ArrayValidators } from "@app/core/validators/array.validators";
import { documentValidator } from "@app/core/validators/document.validator";
import { getBeritaAcaraPengoperasianTersusDocumentConfigurations } from "@app/modules/layanan/configs/tersus/berita-acara-pengoperasian-tersus-document.config";
import { getAllTersusDocumentTypesForPengoperasian } from "@app/modules/layanan/configs/tersus/tersus-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { debounceTime, filter, forkJoin, map, Observable, pairwise, ReplaySubject, startWith, Subject, takeUntil } from "rxjs";
import { createTersusFormWithRelation, EnableTersusPropertyForCompany, EnableTersusPropertyForDocumentOnly } from "../../components/tersus-form";

@Component({
  selector: 'app-berita-acara-pengoperasian-tersus-form',
  templateUrl: './berita-acara-pengoperasian-tersus-form.component.html',
  styleUrl: './berita-acara-pengoperasian-tersus-form.component.less'
})
export class BeritaAcaraPengoperasianTersusFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  baForm: FormGroup;
  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;
  isAdministrator: boolean = false;

  uploadConfigurations: DocumentUploadConfiguration<BeritaAcaraPengoperasianTersusDocumentType>[] = [];

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  tersus: Tersus;
  sourceTersus: Tersus;
  feasibleTersuses: Tersus[] = [];

  tersusDocumentTypes: TersusDocumentType[] = getAllTersusDocumentTypesForPengoperasian();
  tersusEnabledProperty: number = EnableTersusPropertyForDocumentOnly;
  updateTersus$: ReplaySubject<Tersus> = new ReplaySubject(1);

  SehatiRole = SehatiRole;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private companyService: CompanyService,
    private baService: BeritaAcaraPengoperasianTersusService,
    private authService: AuthService,
    private sharedService: SharedService,
    private tersusService: TersusService,
  ) {
    this.baForm = this.createBeritaAcaraForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Berita Acara Pengoperasian Tersus');

    let baId = parseInt(this.route.snapshot.params['baId']);
    if (baId) {
      let beritaAcara$ = this.baService.getAsync(baId, { queryType: 'full' })
      forkJoin([this.fetchAllFeasibleTersus$(), beritaAcara$])
        .subscribe(([feasibleTersuses, entity]) => {
          this.feasibleTersuses = feasibleTersuses;
          this.companies = [entity.company];
          this.tersus = entity.tersus;

          this.baForm.patchValue(entity, { emitEvent: false });
          this.baForm.get('isPartial').patchValue(entity.isPartial);
          this.baForm.get('fkCompanyId').patchValue(entity.company.id);

          this.fetchSourceTersus(entity.fkSourceTersusId);
          this.setupSourceTersusListener(entity.fkSourceTersusId);
          this.setupUploadConfigurations(entity.documents);
          this.updateTersus$.next(entity.tersus);
        });
    } else {
      this.setupSourceTersusListener(null);
      this.setupUploadConfigurations([]);
      this.fetchAllFeasibleTersus();
      this.setupCompanyIdListener();
    }

    this.setupCompanySearch();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.baForm.controls; }
  get tersusForm() { return this.baForm.get('tersus') as FormGroup; }

  createBeritaAcaraForm(formBuilder: FormBuilder): FormGroup {
    let tersusForm = createTersusFormWithRelation(formBuilder);
    tersusForm.get('documents').setValidators([
      documentValidator<TersusDocumentType>([
        TersusDocumentType.NibBerbasisResiko,
        TersusDocumentType.IzinUsaha,
        TersusDocumentType.DokumenHakTanah,
        TersusDocumentType.DokumenLingkunganHidup,
        TersusDocumentType.IzinSebelumnya
      ])
    ]);

    let form = formBuilder.group({
      id: [0, [Validators.required]],
      auditPlanDate: [null, [Validators.required]],
      tersus: tersusForm,
      companyRepresentatives: [[], [ArrayValidators.minLength(1)]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      fkSourceTersusId: [null, [Validators.required]],
      fkTersusId: [0, []],
      isPartial: [false, []],
      documents: [[], []],
    });

    form.get('fkCompanyId').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(companyId => {
        let company = this.companies.find(e => e.id === companyId);
        if (!company) {
          this.selectedCompany = null;
          form.get('fkOwnerId').patchValue(null);
          tersusForm.get('fkCompanyId').patchValue(null);
          tersusForm.get('fkOwnerId').patchValue(null);
        } else {
          this.selectedCompany = company;
          form.get('fkOwnerId').patchValue(company.id as any);
          tersusForm.get('fkCompanyId').patchValue(company.id as any);
          tersusForm.get('fkOwnerId').patchValue(company.id as any);
        }
      });

    form.get('isPartial').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(isPartial => {
        this.tersusEnabledProperty = isPartial
          ? EnableTersusPropertyForCompany
          : EnableTersusPropertyForDocumentOnly;

        // This is to make sure this update later than enabled property
        setTimeout(() => this.updateTersus$.next(this.tersus), 0);
      });

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.baForm);
    if (this.baForm.invalid)
      return;

    this.isSubmitting = true;
    this.baService.createOrUpdateAsync(this.baForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.baForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/layanan/tersus/pengoperasian/berita-acara');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  setupSourceTersusListener(sourceTersusId: number): void {
    this.baForm.get('fkSourceTersusId').valueChanges
      .pipe(startWith(sourceTersusId), pairwise(), takeUntil(this.destroyed$))
      .subscribe(([previousTersusId, tersusId]) => {
        let updateTersus = previousTersusId !== tersusId;
        if (!tersusId)
          this.clearTersus();
        else if (updateTersus)
          this.fetchSourceTersus(tersusId, updateTersus);
      });
  }

  setupUploadConfigurations(documents: BeritaAcaraPengoperasianTersusDocument[]): void {
    this.uploadConfigurations = getBeritaAcaraPengoperasianTersusDocumentConfigurations(
      this.baService,
      documents,
      [
        BeritaAcaraPengoperasianTersusDocumentType.SuratTugasPerusahaan
      ]
    );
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
        this.baForm.get('fkCompanyId').patchValue(company.id);
      });
  }

  onSearchCompany(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.companySearch$.next(keywords);
  }

  onCompanyRepresentativesChange(companyRepresentatives: string[]): void {
    this.baForm.get('companyRepresentatives').patchValue(companyRepresentatives);
  }

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPengoperasianTersusDocumentType>): void {
    documentUpload<BeritaAcaraPengoperasianTersusDocument, BeritaAcaraPengoperasianTersusDocumentType>(this.baForm, document, config);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPengoperasianTersusDocument>(this.baForm, upload);
  }

  fetchAllFeasibleTersus$(): Observable<Tersus[]> {
    return this.tersusService.getAllFeasibleAsync(LayananType.BaPengoperasianTersus);
  }

  fetchAllFeasibleTersus(): void {
    this.fetchAllFeasibleTersus$()
      .subscribe((tersuses) => {
        this.feasibleTersuses = tersuses;
      });
  }

  fetchTersus$(tersusId: number): Observable<Tersus> {
    return this.tersusService.getAsync(tersusId, { queryType: 'full' });
  }

  fetchSourceTersus(tersusId: number, updateTersus: boolean = false): void {
    this.fetchTersus$(tersusId)
      .subscribe((tersus) => {
        if (updateTersus) {
          let existingDocuments = this.tersusForm.get('documents').value;
          let newTersus: Tersus = { ...tersus, documents: existingDocuments }
          this.tersusForm.patchValue(newTersus);
          setTimeout(() => this.updateTersus$.next(newTersus), 0);
          this.tersus = newTersus;
        }

        this.sourceTersus = JSON.parse(JSON.stringify(tersus));
      });
  }

  openSidebar(): void {
    this.isSidebarVisible = true;
  }

  closeSidebar(): void {
    this.isSidebarVisible = false;
  }

  back(): void {
    this.location.back();
  }

  clearTersus(): void {
    this.sourceTersus = null;
    this.baForm.get('tersus').setValue(createTersusFormWithRelation(this.formBuilder).value);
    this.baForm.get('isPartial').patchValue(false);
  }  
}
