import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPengembanganTuksDocument } from "@app/core/models/gen/beritaAcaraPengembanganTuksDocument";
import { BeritaAcaraPengembanganTuksDocumentType } from "@app/core/models/gen/beritaAcaraPengembanganTuksDocumentType";
import { Company } from "@app/core/models/gen/company";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { LayananType } from "@app/core/models/gen/layananType";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Tuks } from "@app/core/models/gen/tuks";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";
import { Upload } from "@app/core/models/gen/upload";
import { AuthService } from "@app/core/services/auth.service";
import { BeritaAcaraPengembanganTuksService } from "@app/core/services/sehati/beritaAcaraPengembanganTuks.service";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { TuksService } from "@app/core/services/sehati/tuks.service";
import { SharedService } from "@app/core/services/shared.service";
import { ArrayValidators } from "@app/core/validators/array.validators";
import { documentValidator } from "@app/core/validators/document.validator";
import { getBeritaAcaraPengembanganTuksDocumentConfigurations } from "@app/modules/layanan/configs/tuks/berita-acara-pengembangan-tuks-document.config";
import { getAllTuksDocumentTypesForPengembangan } from "@app/modules/layanan/configs/tuks/tuks-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { debounceTime, filter, forkJoin, map, Observable, pairwise, ReplaySubject, startWith, Subject, takeUntil } from "rxjs";
import { createTuksFormWithRelation, EnableTuksPropertyForCompany } from "../../components/tuks-form";

@Component({
  selector: 'app-berita-acara-pengembangan-tuks-form',
  templateUrl: './berita-acara-pengembangan-tuks-form.component.html',
  styleUrl: './berita-acara-pengembangan-tuks-form.component.less'
})
export class BeritaAcaraPengembanganTuksFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  baForm: FormGroup;
  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;

  uploadConfigurations: DocumentUploadConfiguration<BeritaAcaraPengembanganTuksDocumentType>[] = [];

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  tuks: Tuks;
  sourceTuks: Tuks;
  feasibleTukses: Tuks[] = [];

  updateTuks$: ReplaySubject<Tuks> = new ReplaySubject(1);
  tuksDocumentTypes: TuksDocumentType[] = getAllTuksDocumentTypesForPengembangan();
  requiredTuksDocumentTypes: TuksDocumentType[] = [TuksDocumentType.DokumenTeknis];
  tuksEnabledProperty: number = EnableTuksPropertyForCompany;

  SehatiRole = SehatiRole;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private companyService: CompanyService,
    private baService: BeritaAcaraPengembanganTuksService,
    private authService: AuthService,
    private sharedService: SharedService,
    private tuksService: TuksService,
  ) {
    this.baForm = this.createBeritaAcaraForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Berita Acara Pengembangan Tuks');

    let baId = parseInt(this.route.snapshot.params['baId']);
    if (baId) {
      let beritaAcara$ = this.baService.getAsync(baId, { queryType: 'full' })
      forkJoin([this.fetchAllFeasibleTuks$(), beritaAcara$])
        .subscribe(([feasibleTukses, entity]) => {
          this.feasibleTukses = feasibleTukses;
          this.companies = [entity.company];

          this.baForm.patchValue(entity, { emitEvent: false });
          this.baForm.get('fkCompanyId').patchValue(entity.fkCompanyId);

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
        TuksDocumentType.DokumenTeknis,
        TuksDocumentType.IzinUsaha,
        TuksDocumentType.DokumenHakTanah,
        TuksDocumentType.DokumenLingkunganHidup,
        TuksDocumentType.IzinSebelumnya
      ])
    ]);

    tuksForm.get('documents').setValidators([
      documentValidator<TuksDocumentType>([
        TuksDocumentType.DokumenTeknis,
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
          this.router.navigateByUrl('/layanan/tuks/pengembangan/berita-acara');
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

  setupUploadConfigurations(documents: BeritaAcaraPengembanganTuksDocument[]): void {
    this.uploadConfigurations = getBeritaAcaraPengembanganTuksDocumentConfigurations(
      this.baService,
      documents,
      [
        BeritaAcaraPengembanganTuksDocumentType.SuratTugasPerusahaan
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPengembanganTuksDocumentType>): void {
    documentUpload<BeritaAcaraPengembanganTuksDocument, BeritaAcaraPengembanganTuksDocumentType>(this.baForm, document, config);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPengembanganTuksDocument>(this.baForm, upload);
  }

  fetchAllFeasibleTuks$(): Observable<Tuks[]> {
    return this.tuksService.getAllFeasibleAsync(LayananType.BaPengembanganTuks);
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
  }  
}
