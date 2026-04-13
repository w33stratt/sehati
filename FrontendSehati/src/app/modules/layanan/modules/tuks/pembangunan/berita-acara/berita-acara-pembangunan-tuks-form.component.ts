import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPembangunanTuksDocument } from "@app/core/models/gen/beritaAcaraPembangunanTuksDocument";
import { BeritaAcaraPembangunanTuksDocumentType } from "@app/core/models/gen/beritaAcaraPembangunanTuksDocumentType";
import { Company } from "@app/core/models/gen/company";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Tuks } from "@app/core/models/gen/tuks";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";
import { Upload } from "@app/core/models/gen/upload";
import { AuthService } from "@app/core/services/auth.service";
import { BeritaAcaraPembangunanTuksService } from "@app/core/services/sehati/beritaAcaraPembangunanTuks.service";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { SharedService } from "@app/core/services/shared.service";
import { ArrayValidators } from "@app/core/validators/array.validators";
import { documentValidator } from "@app/core/validators/document.validator";
import { getBeritaAcaraPembangunanTuksDocumentConfigurations } from "@app/modules/layanan/configs/tuks/berita-acara-pembangunan-tuks-document.config";
import { getAllTuksDocumentTypes } from "@app/modules/layanan/configs/tuks/tuks-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { ReplaySubject, Subject, debounceTime, filter, map, takeUntil } from "rxjs";
import { EnableTuksPropertyForCompany, createTuksForm } from "../../components/tuks-form";

@Component({
  selector: 'app-berita-acara-pembangunan-tuks-form',
  templateUrl: './berita-acara-pembangunan-tuks-form.component.html',
  styleUrl: './berita-acara-pembangunan-tuks-form.component.less'
})
export class BeritaAcaraPembangunanTuksFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  baForm: FormGroup;
  isSubmitting: boolean = false;

  uploadConfigurations: DocumentUploadConfiguration<BeritaAcaraPembangunanTuksDocumentType>[] = [];

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  updateTuks$: ReplaySubject<Tuks> = new ReplaySubject(1);
  tuksDocumentTypes: TuksDocumentType[] = getAllTuksDocumentTypes();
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
    private baService: BeritaAcaraPembangunanTuksService,
    private authService: AuthService,
    private sharedService: SharedService,
  ) {
    this.baForm = this.createBeritaAcaraForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Berita Acara Pembangunan Tuks');

    let baId = parseInt(this.route.snapshot.params['baId']);
    if (baId) {
      this.baService
        .getAsync(baId, { queryType: 'full' })
        .subscribe(entity => {
          this.companies = [entity.company];
          this.baForm.patchValue(entity);
          this.updateTuks$.next(entity.tuks);
          this.setupUploadConfigurations(entity.documents);
        });
    } else {
      this.setupUploadConfigurations([]);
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
    let tuksForm = createTuksForm(formBuilder);

    tuksForm.get('documents').setValidators([
      documentValidator<TuksDocumentType>([
        TuksDocumentType.NibBerbasisResiko,
        TuksDocumentType.DokumenTeknis,
        TuksDocumentType.IzinUsaha,
        TuksDocumentType.DokumenHakTanah,
        TuksDocumentType.DokumenLingkunganHidup,
      ])
    ]);
    
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      auditPlanDate: [null, [Validators.required]],
      tuks: tuksForm,
      companyRepresentatives: [[], [ArrayValidators.minLength(1)]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      fkTuksId: [0, []],
      documents: [[], [documentValidator<BeritaAcaraPembangunanTuksDocumentType>([
        BeritaAcaraPembangunanTuksDocumentType.SuratTugasPerusahaan,
      ])]],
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
          this.router.navigateByUrl('/layanan/tuks/pembangunan/berita-acara');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  setupUploadConfigurations(documents: BeritaAcaraPembangunanTuksDocument[]): void {
    this.uploadConfigurations = getBeritaAcaraPembangunanTuksDocumentConfigurations(
      this.baService,
      documents,
      [
        BeritaAcaraPembangunanTuksDocumentType.SuratTugasPerusahaan
      ],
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPembangunanTuksDocumentType>): void {
    documentUpload<BeritaAcaraPembangunanTuksDocument, BeritaAcaraPembangunanTuksDocumentType>(this.baForm, document, config);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPembangunanTuksDocument>(this.baForm, upload);
  }

  back(): void {
    this.location.back();
  }  
}
