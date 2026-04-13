import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPerpanjanganPengoperasianTuksDocument } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksDocument";
import { BeritaAcaraPerpanjanganPengoperasianTuksDocumentType } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksDocumentType";
import { Company } from "@app/core/models/gen/company";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { LayananType } from "@app/core/models/gen/layananType";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Tuks } from "@app/core/models/gen/tuks";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";
import { Upload } from "@app/core/models/gen/upload";
import { AuthService } from "@app/core/services/auth.service";
import { BeritaAcaraPerpanjanganPengoperasianTuksService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTuks.service";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { TuksService } from "@app/core/services/sehati/tuks.service";
import { SharedService } from "@app/core/services/shared.service";
import { ArrayValidators } from "@app/core/validators/array.validators";
import { documentValidator } from "@app/core/validators/document.validator";
import { getBeritaAcaraPerpanjanganPengoperasianTuksDocumentConfigurations } from "@app/modules/layanan/configs/tuks/berita-acara-perpanjangan-pengoperasian-tuks-document.config";
import { getAllTuksDocumentTypesForPerpanjanganPengoperasian } from "@app/modules/layanan/configs/tuks/tuks-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Observable, ReplaySubject, Subject, debounceTime, filter, forkJoin, map, pairwise, startWith, takeUntil } from "rxjs";
import { EnableTuksPropertyForDocumentOnly, createTuksDocumentForm } from "../../components/tuks-form";

@Component({
  selector: 'app-berita-acara-perpanjangan-pengoperasian-tuks-form',
  templateUrl: './berita-acara-perpanjangan-pengoperasian-tuks-form.component.html',
  styleUrl: './berita-acara-perpanjangan-pengoperasian-tuks-form.component.less'
})
export class BeritaAcaraPerpanjanganPengoperasianTuksFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  baForm: FormGroup;
  isSubmitting: boolean = false;

  uploadConfigurations: DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengoperasianTuksDocumentType>[] = [];
  feasibleTukses: Tuks[] = [];

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  updateTuks$: ReplaySubject<Tuks> = new ReplaySubject(1);
  tuksDocumentTypes: TuksDocumentType[] = getAllTuksDocumentTypesForPerpanjanganPengoperasian();
  tuksEnabledProperty = EnableTuksPropertyForDocumentOnly;

  // VIEW PROPERITES
  tuksForView: Tuks;

  LayananType = LayananType;
  SehatiRole = SehatiRole;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private companyService: CompanyService,
    private baService: BeritaAcaraPerpanjanganPengoperasianTuksService,
    private authService: AuthService,
    private sharedService: SharedService,
    private tuksService: TuksService,
  ) {
    this.baForm = this.createBeritaAcaraForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Berita Acara Perpanjangan Pengoperasian Tuks');

    let baId = parseInt(this.route.snapshot.params['baId']);
    if (baId) {
      let beritaAcara$ = this.baService.getAsync(baId, { queryType: 'full' })
      forkJoin([this.fetchAllFeasibleTuks$(), beritaAcara$])
        .subscribe(([feasibleTukses, entity]) => {
          this.feasibleTukses = feasibleTukses;
          this.companies = [entity.company];

          this.baForm.patchValue(entity, { emitEvent: false });
          this.baForm.get('fkCompanyId').patchValue(entity.company.id);

          this.fetchTuksForView(entity.fkSourceTuksId);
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
    let tuksForm = createTuksDocumentForm(formBuilder);
    tuksForm.get('documents').setValidators([
      documentValidator<TuksDocumentType>([
        TuksDocumentType.NibBerbasisResiko,
        TuksDocumentType.IzinUsaha,
        TuksDocumentType.DokumenHakTanah,
        TuksDocumentType.DokumenLingkunganHidup,
        TuksDocumentType.BuktiPelunasanPembayaranPnbpPenggunaanPerairan,
        TuksDocumentType.IzinSebelumnya,
      ])
    ]);

    let form = formBuilder.group({
      id: [0, [Validators.required]],
      auditPlanDate: [null, [Validators.required]],
      tuks: tuksForm,
      companyRepresentatives: [[], [ArrayValidators.minLength(1)]],
      fkTuksId: [0, []],
      fkSourceTuksId: [null, [Validators.required]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      documents: [[], []],
    });

    form.get('fkCompanyId').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(companyId => {
        let company = this.companies.find(e => e.id === companyId);
        if (!company) {
          this.selectedCompany = null;
          form.get('fkOwnerId').patchValue(null);
        } else {
          this.selectedCompany = company;
          form.get('fkOwnerId').patchValue(company.id as any);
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
          this.router.navigateByUrl('/layanan/tuks/perpanjangan/pengoperasian/berita-acara');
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
          this.fetchTuksForView(tuksId);
      });
  }

  setupUploadConfigurations(documents: BeritaAcaraPerpanjanganPengoperasianTuksDocument[]): void {
    this.uploadConfigurations = getBeritaAcaraPerpanjanganPengoperasianTuksDocumentConfigurations(
      this.baService,
      documents,
      [
        BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratTugasPerusahaan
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengoperasianTuksDocumentType>): void {
    documentUpload<BeritaAcaraPerpanjanganPengoperasianTuksDocument, BeritaAcaraPerpanjanganPengoperasianTuksDocumentType>(this.baForm, document, config);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPerpanjanganPengoperasianTuksDocument>(this.baForm, upload);
  }

  fetchAllFeasibleTuks$(): Observable<Tuks[]> {
    return this.tuksService.getAllFeasibleAsync(LayananType.BaPerpanjanganPengoperasianTuks);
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

  fetchTuksForView(tuksId: number): void {
    this.tuksService
      .getAsync(tuksId, { queryType: 'full' })
      .subscribe((tuks) => {
        this.tuksForView = tuks;
      });
  }

  back(): void {
    this.location.back();
  }

  clearTuks(): void {
    this.tuksForView = null;
    this.baForm.get('tuks').setValue(createTuksDocumentForm(this.formBuilder).value);
  }  
}
