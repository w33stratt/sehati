import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { BeritaAcaraPembangunanTersusDocument } from '@app/core/models/gen/beritaAcaraPembangunanTersusDocument';
import { BeritaAcaraPembangunanTersusDocumentType } from '@app/core/models/gen/beritaAcaraPembangunanTersusDocumentType';
import { Company } from '@app/core/models/gen/company';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Tersus } from '@app/core/models/gen/tersus';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { AuthService } from '@app/core/services/auth.service';
import { BeritaAcaraPembangunanTersusService } from '@app/core/services/sehati/beritaAcaraPembangunanTersus.service';
import { CompanyService } from '@app/core/services/sehati/company.service';
import { SharedService } from '@app/core/services/shared.service';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { documentValidator } from '@app/core/validators/document.validator';
import { getBeritaAcaraPembangunanTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/berita-acara-pembangunan-tersus-document.config';
import { getAllTersusDocumentTypes } from '@app/modules/layanan/configs/tersus/tersus-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { documentUpload, documentUploadRemove, } from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ReplaySubject, Subject, debounceTime, filter, map, takeUntil } from 'rxjs';
import { EnableTersusPropertyForCompany, createTersusForm, } from '../../components/tersus-form';

@Component({
  selector: 'app-berita-acara-pembangunan-tersus-form',
  templateUrl: './berita-acara-pembangunan-tersus-form.component.html',
  styleUrl: './berita-acara-pembangunan-tersus-form.component.less',
})
export class BeritaAcaraPembangunanTersusFormComponent
  implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  baForm: FormGroup;
  isSubmitting: boolean = false;

  uploadConfigurations: DocumentUploadConfiguration<BeritaAcaraPembangunanTersusDocumentType>[] =
    [];

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  updateTersus$: ReplaySubject<Tersus> = new ReplaySubject(1);
  tersusDocumentTypes: TersusDocumentType[] = getAllTersusDocumentTypes();
  requiredTersusDocumentTypes: TersusDocumentType[] = [TersusDocumentType.DokumenTeknis];
  tersusEnabledProperty: number = EnableTersusPropertyForCompany;

  SehatiRole = SehatiRole;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private companyService: CompanyService,
    private baService: BeritaAcaraPembangunanTersusService,
    private authService: AuthService,
    private sharedService: SharedService
  ) {
    this.baForm = this.createBeritaAcaraForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Berita Acara Pembangunan Tersus');

    let baId = parseInt(this.route.snapshot.params['baId']);
    if (baId) {
      this.baService
        .getAsync(baId, { queryType: 'full' })
        .subscribe((entity) => {
          this.companies = [entity.company];
          this.baForm.patchValue(entity);
          this.updateTersus$.next(entity.tersus);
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

  get f() {
    return this.baForm.controls;
  }
  get tersusForm() {
    return this.baForm.get('tersus') as FormGroup;
  }

  createBeritaAcaraForm(formBuilder: FormBuilder): FormGroup {
    let tersusForm = createTersusForm(formBuilder);
    tersusForm.get('documents').setValidators([
      documentValidator<TersusDocumentType>([
        TersusDocumentType.NibBerbasisResiko,
        TersusDocumentType.DokumenTeknis,
        TersusDocumentType.IzinUsaha,
        TersusDocumentType.DokumenHakTanah,
        TersusDocumentType.DokumenLingkunganHidup,
      ])
    ]);

    let form = formBuilder.group({
      id: [0, [Validators.required]],
      auditPlanDate: [null, [Validators.required]],
      tersus: tersusForm,
      companyRepresentatives: [[], [ArrayValidators.minLength(1)]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      fkTersusId: [0, []],
      documents: [
        [],
        [
          documentValidator<BeritaAcaraPembangunanTersusDocumentType>([
            BeritaAcaraPembangunanTersusDocumentType.SuratTugasPerusahaan,
          ]),
        ],
      ],
    });

    form
      .get('fkCompanyId')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((companyId) => {
        let company = this.companies.find((e) => e.id === companyId);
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

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.baForm);
    if (this.baForm.invalid) return;

    this.isSubmitting = true;
    this.baService.createOrUpdateAsync(this.baForm.value).subscribe({
      next: (result) => {
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.baForm.get('id').patchValue(result);
        this.isSubmitting = false;
        this.router.navigateByUrl('/layanan/tersus/pembangunan/berita-acara');
      },
      error: (error) => {
        let message = error.error?.detail || 'Penyimpanan gagal.';
        this.notification.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  setupUploadConfigurations(
    documents: BeritaAcaraPembangunanTersusDocument[]
  ): void {
    this.uploadConfigurations =
      getBeritaAcaraPembangunanTersusDocumentConfigurations(
        this.baService,
        documents,
        [BeritaAcaraPembangunanTersusDocumentType.SuratTugasPerusahaan]
      );
  }

  setupCompanySearch(): void {
    this.companySearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.companyService
          .getAllAsync({ queryType: 'full', keywords: keywords })
          .subscribe((companies) => {
            this.companies = companies;
          });
      });
  }

  setupCompanyIdListener(): void {
    this.authService
      .getCurrentUser()
      .pipe(
        map((user) => user.nib),
        filter((nib) => !!nib),
        takeUntil(this.destroyed$)
      )
      .subscribe((nib) => {
        this.fetchCompany(nib);
      });
  }

  fetchCompany(id: string): void {
    this.companyService
      .getAsync(id, { queryType: 'full' })
      .subscribe((company) => {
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
    this.baForm
      .get('companyRepresentatives')
      .patchValue(companyRepresentatives);
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<BeritaAcaraPembangunanTersusDocumentType>
  ): void {
    documentUpload<
      BeritaAcaraPembangunanTersusDocument,
      BeritaAcaraPembangunanTersusDocumentType
    >(this.baForm, document, config);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPembangunanTersusDocument>(
      this.baForm,
      upload
    );
  }

  back(): void {
    this.location.back();
  }  
}
