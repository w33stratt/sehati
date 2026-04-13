import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { Company } from '@app/core/models/gen/company';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { InquiryNibLegalResponseDto } from '@app/core/models/gen/inquiryNibLegalResponseDto';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Siukak } from '@app/core/models/gen/siukak';
import { SiukakDocument } from '@app/core/models/gen/siukakDocument';
import { SiukakDocumentType } from '@app/core/models/gen/siukakDocumentType';
import { SiukakExpert } from '@app/core/models/gen/siukakExpert';
import { SiukakStatus } from '@app/core/models/gen/siukakStatus';
import { Upload } from '@app/core/models/gen/upload';
import { AuthService } from '@app/core/services/auth.service';
import { CompanyService } from '@app/core/services/sehati/company.service';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import { SharedService } from '@app/core/services/shared.service';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { documentValidator } from '@app/core/validators/document.validator';
import {
  getAllSiukakDocumentTypesForCompany,
  getSiukakDocumentConfigurations,
} from '@app/modules/layanan/configs/siukak/siukak-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { documentUpload, documentUploadRemove } from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import {
  debounceTime,
  filter,
  map,
  ReplaySubject,
  Subject,
  takeUntil
} from 'rxjs';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-siukak-form',
  templateUrl: './siukak-form.component.html',
  styleUrl: './siukak-form.component.less',
})
export class SiukakFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permit: Siukak;
  permitForm: FormGroup;
  isSubmitting: boolean = false;
  isOssLegalDataLoading: boolean = false;

  ossLegalData: InquiryNibLegalResponseDto = {
    personsInCharge: [],
    shareholders: [],
  };
  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  companies: Company[] = [];

  documentTypes: SiukakDocumentType[] = getAllSiukakDocumentTypesForCompany();
  uploadConfigurations: DocumentUploadConfiguration<SiukakDocumentType>[] = [];
  uploadConfigurationsTechnical: DocumentUploadConfiguration<SiukakDocumentType>[] =
    [];
  uploadConfigurationsAdministrative: DocumentUploadConfiguration<SiukakDocumentType>[] =
    [];

  technicalDocumentTypes: SiukakDocumentType[] = [
    SiukakDocumentType.BuktiKepemilikanKantor,
    SiukakDocumentType.DokumenManajemenMutu,
  ];

  administrativeDocumentTypes: SiukakDocumentType[] = [
    ...this.documentTypes.filter(
      (type) => !this.technicalDocumentTypes.includes(type)
    ),
  ];

  SehatiRole = SehatiRole;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private authService: AuthService,
    private permitService: SiukakService,
    private companyService: CompanyService,
    private sharedService: SharedService
  ) {
    this.permitForm = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form SIUKAK');

    // this.checkHasActivePermit();

    let permitId = parseInt(this.route.snapshot.params['permitId']);
    if (permitId) {
      this.fetch(permitId);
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
    return this.permitForm.controls;
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      ossData: [null, [Validators.required]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, []],
      companyOwnerName: [null, [Validators.required]],
      companyOwnerAddress: [null, [Validators.required]],
      documents: [
        [],
        [documentValidator<SiukakDocumentType>(this.documentTypes)],
      ],
      experts: [[], [ArrayValidators.minLength(1)]],
    });

    form
      .get('fkCompanyId')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((companyId) => {
        let company = this.companies.find((e) => e.id === companyId);
        if (!company) {
          this.ossLegalData = { personsInCharge: [], shareholders: [] };
          form.get('fkOwnerId').patchValue(null);
        } else {
          form.get('fkOwnerId').patchValue(company.id as any);
          this.fetchOssLegalData(companyId);
        }
      });

    return form;
  }

  fetch(permitId: number): void {
    let permit$ = this.permitService.getAsync(permitId, {
      queryType: 'edit',
    });

    permit$.subscribe({
      next: (permit) => {
        this.companies = [permit.company];
        this.permit = permit;
        this.permitForm.patchValue(permit, { emitEvent: false });
        this.ossLegalData = JSON.parse(permit.ossData);

        this.setupUploadConfigurations(permit.documents);
      },
    });
  }

  fetchOssLegalData(nib: string): void {
    this.isOssLegalDataLoading = true;
    this.permitService.getOssLegalDataAsync(nib).subscribe((ossLegalData) => {
      this.ossLegalData = ossLegalData;
      this.permitForm.get('ossData').patchValue(JSON.stringify(ossLegalData));
      this.isOssLegalDataLoading = false;
    });
  }

  onSubmit(): void {
    validateAllFormFields(this.permitForm);
    this.validateExpertsDocument();
    if (this.permitForm.invalid) return;

    this.isSubmitting = true;
    this.permitService.createOrUpdateAsync(this.permitForm.value).subscribe({
      next: (result) => {
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.permitForm.get('id').patchValue(result);
        this.isSubmitting = false;
        this.router.navigateByUrl('/layanan/siukak/permit');
      },
      error: (error) => {
        let message = error.error?.detail || 'Penyimpanan gagal.';
        this.notification.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  setupUploadConfigurations(documents: SiukakDocument[]): void {
    this.uploadConfigurations = getSiukakDocumentConfigurations(
      this.permitService,
      documents,
      this.documentTypes
    );

    // listen to uploadConfigurations changes
    this.uploadConfigurationsTechnical = this.uploadConfigurations.filter((e) =>
      this.technicalDocumentTypes.includes(e.documentType)
    );
    this.uploadConfigurationsAdministrative = this.uploadConfigurations.filter(
      (e) => this.administrativeDocumentTypes.includes(e.documentType)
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

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<SiukakDocumentType>
  ): void {
    const id = this.f.id.value;

    documentUpload<SiukakDocument, SiukakDocumentType>(
      this.permitForm,
      document,
      config,
      id ?? 0,
    );
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<SiukakDocument>(this.permitForm, upload);
  }

  onDocumentAdd(config: DocumentUploadConfiguration<SiukakDocumentType>): void {
    let lastConfigIndex = this.uploadConfigurations
      .map((e) => e.documentType)
      .lastIndexOf(config.documentType);
    let newConfig = {
      ...config,
      id: uuidv4(),
      data: null,
      canAdd: false,
      canRemove: true,
    };
    this.uploadConfigurations.splice(lastConfigIndex + 1, 0, newConfig);
  }

  onDocumentRemove(
    config: DocumentUploadConfiguration<SiukakDocumentType>
  ): void {
    if (config.data) {
      let siukakDocumentControl = this.permitForm.get('documents');
      let siukakDocuments: SiukakDocument[] = siukakDocumentControl.value;
      siukakDocumentControl.patchValue([
        ...siukakDocuments.filter(
          (e) => e.fkUploadId !== config.data.fkUploadId
        ),
      ]);
    }

    let index = this.uploadConfigurations.findIndex((e) => e.id === config.id);
    this.uploadConfigurations.splice(index, 1);
  }

  onExpertChange(experts: SiukakExpert[]): void {
    this.permitForm.get('experts').patchValue(experts);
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
        this.permitForm.get('fkCompanyId').patchValue(company.id);
      });
  }

  onSearchCompany(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.companySearch$.next(keywords);
  }

  back(): void {
    this.location.back();
  }

  validateExpertsDocument(): void {
    let experts = this.permitForm.get('experts').value;
    let expertsWithouDocument = experts.filter((e) => !e.document);
    if (expertsWithouDocument.length > 0) {
      this.notification.error(null, 'Dokumen Tenaga Ahli belum diisi.');

      // invalidate the form
      this.permitForm.get('experts').setErrors({ documentRequired: true });
    }
  }

  checkHasActivePermit(): void {
    const activeStatuses = [];
    for (const value of Object.values(SiukakStatus)) {
      if (typeof value === "number") {
        if (value !== SiukakStatus.Rejected && value !== SiukakStatus.Finished) {
          activeStatuses.push(value);
        }
      }
    };

    this.permitService
      .getAllAsync()
      .subscribe((res) => {
        const hasActivePermit = res.some((permit) => activeStatuses.includes(permit.lastStatus));

        if (hasActivePermit) {
          this.notification.warning(
            'Peringatan',
            'Tidak dapat membuat permohonan baru sampai permohonan yang sudah diajukan selesai'
          );

          // redirect to list
          this.router.navigateByUrl('/layanan/siukak/permit');
          return;
        }
      });
  }
}
