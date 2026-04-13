import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPengoperasianTuksDocument } from "@app/core/models/gen/beritaAcaraPengoperasianTuksDocument";
import { BeritaAcaraPengoperasianTuksDocumentType } from "@app/core/models/gen/beritaAcaraPengoperasianTuksDocumentType";
import { Company } from "@app/core/models/gen/company";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { LayananType } from "@app/core/models/gen/layananType";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Tuks } from "@app/core/models/gen/tuks";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";
import { Upload } from "@app/core/models/gen/upload";
import { AuthService } from "@app/core/services/auth.service";
import { BeritaAcaraPengoperasianTuksService } from "@app/core/services/sehati/beritaAcaraPengoperasianTuks.service";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { TuksService } from "@app/core/services/sehati/tuks.service";
import { SharedService } from "@app/core/services/shared.service";
import { ArrayValidators } from "@app/core/validators/array.validators";
import { documentValidator } from "@app/core/validators/document.validator";
import { getBeritaAcaraPengoperasianTuksDocumentConfigurations } from "@app/modules/layanan/configs/tuks/berita-acara-pengoperasian-tuks-document.config";
import { getAllTuksDocumentTypesForPengoperasian } from "@app/modules/layanan/configs/tuks/tuks-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { debounceTime, filter, forkJoin, map, Observable, pairwise, ReplaySubject, startWith, Subject, takeUntil } from "rxjs";
import { createTuksFormWithRelation, EnableTuksPropertyForCompany, EnableTuksPropertyForDocumentOnly } from "../../components/tuks-form";

@Component({
  selector: 'app-berita-acara-pengoperasian-tuks-form',
  templateUrl: './berita-acara-pengoperasian-tuks-form.component.html',
  styleUrl: './berita-acara-pengoperasian-tuks-form.component.less'
})
export class BeritaAcaraPengoperasianTuksFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  baForm: FormGroup;
  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;
  isAdministrator: boolean = false;

  uploadConfigurations: DocumentUploadConfiguration<BeritaAcaraPengoperasianTuksDocumentType>[] = [];

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  tuks: Tuks;
  sourceTuks: Tuks;
  feasibleTukses: Tuks[] = [];

  tuksDocumentTypes: TuksDocumentType[] = getAllTuksDocumentTypesForPengoperasian();
  tuksEnabledProperty: number = EnableTuksPropertyForDocumentOnly;
  updateTuks$: ReplaySubject<Tuks> = new ReplaySubject(1);

  SehatiRole = SehatiRole;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private companyService: CompanyService,
    private baService: BeritaAcaraPengoperasianTuksService,
    private authService: AuthService,
    private sharedService: SharedService,
    private tuksService: TuksService,
  ) {
    this.baForm = this.createBeritaAcaraForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Berita Acara Pengoperasian Tuks');

    let baId = parseInt(this.route.snapshot.params['baId']);
    if (baId) {
      let beritaAcara$ = this.baService.getAsync(baId, { queryType: 'full' })
      forkJoin([this.fetchAllFeasibleTuks$(), beritaAcara$])
        .subscribe(([feasibleTukses, entity]) => {
          this.feasibleTukses = feasibleTukses;
          this.companies = [entity.company];
          this.tuks = entity.tuks;

          this.baForm.patchValue(entity, { emitEvent: false });
          this.baForm.get('isPartial').patchValue(entity.isPartial);
          this.baForm.get('fkCompanyId').patchValue(entity.company.id);

          this.fetchSourceTuks(entity.fkSourceTuksId);
          this.setupSourceTuksListener(entity.fkSourceTuksId);
          this.setupUploadConfigurations(entity.documents);
          this.updateTuks$.next(entity.tuks);
        });
    } else {
      this.setupSourceTuksListener(null);
      this.setupUploadConfigurations([]);
      this.fetchAllFeasibleTuks();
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
  get tuksForm() { return this.baForm.get('tuks') as FormGroup; }

  createBeritaAcaraForm(formBuilder: FormBuilder): FormGroup {
    let tuksForm = createTuksFormWithRelation(formBuilder);

    tuksForm.get('documents').setValidators([
      documentValidator<TuksDocumentType>([
        TuksDocumentType.NibBerbasisResiko,
        TuksDocumentType.IzinUsaha,
        TuksDocumentType.DokumenHakTanah,
        TuksDocumentType.DokumenLingkunganHidup,
        TuksDocumentType.IzinSebelumnya
      ])
    ]);

    let form = formBuilder.group({
      id: [0, [Validators.required]],
      auditPlanDate: [null, [Validators.required]],
      tuks: tuksForm,
      companyRepresentatives: [[], [ArrayValidators.minLength(1)]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      fkSourceTuksId: [null, [Validators.required]],
      fkTuksId: [0, []],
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
          tuksForm.get('fkCompanyId').patchValue(null);
          tuksForm.get('fkOwnerId').patchValue(null);
        } else {
          this.selectedCompany = company;
          form.get('fkOwnerId').patchValue(company.id as any);
          tuksForm.get('fkCompanyId').patchValue(company.id as any);
          tuksForm.get('fkOwnerId').patchValue(company.id as any);
        }
      });

    form.get('isPartial').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(isPartial => {
        this.tuksEnabledProperty = isPartial
          ? EnableTuksPropertyForCompany
          : EnableTuksPropertyForDocumentOnly;

        // This is to make sure this update later than enabled property
        setTimeout(() => this.updateTuks$.next(this.tuks), 0);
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
          this.router.navigateByUrl('/layanan/tuks/pengoperasian/berita-acara');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  setupSourceTuksListener(sourceTuksId: number): void {
    this.baForm.get('fkSourceTuksId').valueChanges
      .pipe(startWith(sourceTuksId), pairwise(), takeUntil(this.destroyed$))
      .subscribe(([previousTuksId, tuksId]) => {
        let updateTuks = previousTuksId !== tuksId;
        if (!tuksId)
          this.clearTuks();
        else if (updateTuks)
          this.fetchSourceTuks(tuksId, updateTuks);
      });
  }

  setupUploadConfigurations(documents: BeritaAcaraPengoperasianTuksDocument[]): void {
    this.uploadConfigurations = getBeritaAcaraPengoperasianTuksDocumentConfigurations(
      this.baService,
      documents,
      [
        BeritaAcaraPengoperasianTuksDocumentType.SuratTugasPerusahaan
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
    if (!keywords || keywords.length < 3) { return; }
    this.companySearch$.next(keywords);
  }

  onCompanyRepresentativesChange(companyRepresentatives: string[]): void {
    this.baForm.get('companyRepresentatives').patchValue(companyRepresentatives);
  }

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPengoperasianTuksDocumentType>): void {
    documentUpload<BeritaAcaraPengoperasianTuksDocument, BeritaAcaraPengoperasianTuksDocumentType>(this.baForm, document, config);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPengoperasianTuksDocument>(this.baForm, upload);
  }

  fetchAllFeasibleTuks$(): Observable<Tuks[]> {
    return this.tuksService.getAllFeasibleAsync(LayananType.BaPengoperasianTuks);
  }

  fetchAllFeasibleTuks(): void {
    this.fetchAllFeasibleTuks$()
      .subscribe((tukses) => {
        this.feasibleTukses = tukses;
      });
  }

  fetchTuks$(tuksId: number): Observable<Tuks> {
    return this.tuksService.getAsync(tuksId, { queryType: 'full' });
  }

  fetchSourceTuks(tuksId: number, updateTuks: boolean = false): void {
    this.fetchTuks$(tuksId)
      .subscribe((tuks) => {
        if (updateTuks) {
          let existingDocuments = this.tuksForm.get('documents').value;
          let newTuks: Tuks = { ...tuks, documents: existingDocuments }
          this.tuksForm.patchValue(newTuks);
          setTimeout(() => this.updateTuks$.next(newTuks), 0);
          this.tuks = newTuks;
        }

        this.sourceTuks = JSON.parse(JSON.stringify(tuks));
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

  clearTuks(): void {
    this.sourceTuks = null;
    this.baForm.get('tuks').setValue(createTuksFormWithRelation(this.formBuilder).value);
    this.baForm.get('isPartial').patchValue(false);
  }  
}
