import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { Company } from '@app/core/models/gen/company';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { AuthService } from '@app/core/services/auth.service';
import { CompanyService } from '@app/core/services/sehati/company.service';
import { SharedService } from '@app/core/services/shared.service';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Observable, ReplaySubject, Subject, filter, map, takeUntil } from 'rxjs';
import {
  getKerjaKerukDocumentConfigurations,
  getKerjaKerukSuratPermohonan,
  getKerjaKerukDokumenPersyaratanAdministrasi,
  getKerjaKerukPersyaratanTeknis,
  getKerjaKerukDokumenPersyaratan,
} from '@app/modules/layanan/configs/keruk/kerja-keruk-document.config';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { documentValidator } from '@app/core/validators/document.validator';
import { DredgingPermitType } from '@app/core/models/gen/dredgingPermitType';
import { DumpingLocationType } from '@app/core/models/gen/dumpingLocationType';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { KerjaKerukDocument } from '@app/core/models/gen/kerjaKerukDocument';
import { KerjaKerukDocumentType } from '@app/core/models/gen/kerjaKerukDocumentType';
import {
  ILocationFormData,
  ILocationFormRegion,
} from '@app/modules/shared-layanan/components/location-form/location-form.component';
import { DredgingPortType } from '@app/core/models/gen/dredgingPortType';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { IDregeEquipment } from '../components/dredge-tool-list/dredge-tool-list.component';
import { IDredgeActivity } from '../components/dredge-activity-list/dredge-activity-list.component';
import { IDredgeLocation } from '../components/dredge-location-list/dredge-location-list.component';
import { KerjaKerukTask } from '@app/core/models/gen/kerjaKerukTask';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

interface IDataDocument {
  documentsPersyaratan: KerjaKerukDocument[];
  documentsPersyaratanAdministrasi: KerjaKerukDocument[];
  documentsPersyaratanTeknis: KerjaKerukDocument[];
  documentsSuratPermohonan: KerjaKerukDocument[];
}

interface IDataDocumentConfig {
  documentsPersyaratan: DocumentUploadConfiguration<KerjaKerukDocumentType>[];
  documentsPersyaratanAdministrasi: DocumentUploadConfiguration<KerjaKerukDocumentType>[];
  documentsPersyaratanTeknis: DocumentUploadConfiguration<KerjaKerukDocumentType>[];
  documentsSuratPermohonan: DocumentUploadConfiguration<KerjaKerukDocumentType>[];
}

interface IDataDocumentType {
  documentsPersyaratan: KerjaKerukDocumentType[];
  documentsPersyaratanAdministrasi: KerjaKerukDocumentType[];
  documentsPersyaratanTeknis: KerjaKerukDocumentType[];
  documentsSuratPermohonan: KerjaKerukDocumentType[];
}

@Component({
  selector: 'app-kerja-keruk-form',
  templateUrl: './kerja-keruk-form.component.html',
  styleUrl: './kerja-keruk-form.component.less',
})
export class KerjaKerukFormComponent implements OnInit, OnDestroy {
  DredgingPortType = DredgingPortType;
  DredgingPermitType = DredgingPermitType;
  DumpingLocationType = DumpingLocationType;

  destroyed$: Subject<void> = new Subject();

  form: FormGroup;
  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;
  isTokenVisible: boolean = false;
  isCategoryChangeEvent = false;
  istTersusDropdown: boolean = true;

  documentConfigs: IDataDocumentConfig = {
    documentsPersyaratan: [],
    documentsPersyaratanAdministrasi: [],
    documentsPersyaratanTeknis: [],
    documentsSuratPermohonan: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsPersyaratan: [...getKerjaKerukDokumenPersyaratan()],
    documentsPersyaratanAdministrasi: [...getKerjaKerukDokumenPersyaratanAdministrasi()],
    documentsPersyaratanTeknis: [...getKerjaKerukPersyaratanTeknis()],
    documentsSuratPermohonan: [...getKerjaKerukSuratPermohonan()],
  };

  companyId$: Observable<string>;
  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  // VIEW PROPERITES
  detailData: KerjaKeruk;
  isEvaluator = false;
  KerjaKerukTask = KerjaKerukTask;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private companyService: CompanyService,
    private kerjaKerukService: KerjaKerukService,
    private authService: AuthService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
  ) {
    this.form = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.isEvaluator = this.route.snapshot.data.task === KerjaKerukTask.EvaluatorApproval;
    this.sharedService.setTitle('Form Persetujuan Pekerjaan Pengerukan');

    this.setupCompanyIdListener();

    let id = parseInt(this.route.snapshot.params['permitId']);
    if (id) {
      this.fetchDetail(id);
    } else {
      this.setupdocumentConfigs({
        documentsPersyaratan: [],
        documentsPersyaratanAdministrasi: [],
        documentsPersyaratanTeknis: [],
        documentsSuratPermohonan: [],
      });
    }
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.form.controls;
  }

  setupCompanyIdListener(): void {
    this.authService
      .getCurrentUser()
      .pipe(
        map((user) => user.nib),
        filter((nib) => !!nib),
        takeUntil(this.destroyed$),
      )
      .subscribe((nib) => {
        this.fetchCompany(nib);
      });
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      activities: [[], [Validators.required, ArrayValidators.minLength(1)]],
      auditors: [[], [Validators.required, ArrayValidators.minLength(1)]],
      businessType: [null, [Validators.required]],
      activityIssuer: [null, [Validators.required]],
      activityDocDate: [null, [Validators.required]],
      activityDocNumber: [null, [Validators.required]],
      dumpingLocationType: [null, [Validators.required]],
      equipments: [[], [Validators.required, ArrayValidators.minLength(1)]],
      id: [0, [Validators.required]],
      documentsPersyaratan: [
        [],
        [
          documentValidator<KerjaKerukDocumentType>([
            KerjaKerukDocumentType.KontrakKerja,
            KerjaKerukDocumentType.DokumenLingkungan,
            KerjaKerukDocumentType.PertimbanganAspekKeselamatan,
            KerjaKerukDocumentType.PetaLautKerjaKeruk,
            KerjaKerukDocumentType.ProposalRencanaKerjaKeruk,
            KerjaKerukDocumentType.DokumenLegalitasStatusPemilik,
          ]),
        ],
      ],
      documentsPersyaratanAdministrasi: [
        [],
        [
          documentValidator<KerjaKerukDocumentType>(
            this.documentConfigTypes.documentsPersyaratanAdministrasi,
          ),
        ],
      ],
      documentsPersyaratanTeknis: [
        [],
        [
          documentValidator<KerjaKerukDocumentType>(
            this.documentConfigTypes.documentsPersyaratanTeknis,
          ),
        ],
      ],
      documentsSuratPermohonan: [
        [],
        [
          documentValidator<KerjaKerukDocumentType>(
            this.documentConfigTypes.documentsSuratPermohonan,
          ),
        ],
      ],
      regions: [[], [ArrayValidators.minLength(1)]],
      kbliId: [null, [Validators.required]],
      locations: [[], [Validators.required, ArrayValidators.minLength(1)]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      nauticalChartNumber: [null, [Validators.required]],
      permitType: [null, [Validators.required]],
      portType: [null, [Validators.required]],
      personInCharge: [null, [Validators.required]],
    });

    form
      .get('fkCompanyId')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((companyId) => {
        let company = this.companies.find((e) => e.id === companyId);
        if (!company) return;

        this.selectedCompany = company;
        form.get('fkOwnerId').patchValue(company.id as any);
      });

    return form;
  }

  fetchDetail(id: any): void {
    this.kerjaKerukService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
      this.companies = [entity.company];

      const { auditors, documents, ...rest } = entity;
      const dataDocument = {
        documentsPersyaratan: [...documents].filter((it) =>
          this.documentConfigTypes.documentsPersyaratan.includes(it.type),
        ),
        documentsPersyaratanAdministrasi: [...documents].filter((it) =>
          this.documentConfigTypes.documentsPersyaratanAdministrasi.includes(it.type),
        ),
        documentsPersyaratanTeknis: [...documents].filter((it) =>
          this.documentConfigTypes.documentsPersyaratanTeknis.includes(it.type),
        ),
        documentsSuratPermohonan: [...documents].filter((it) =>
          this.documentConfigTypes.documentsSuratPermohonan.includes(it.type),
        ),
      };

      this.form.patchValue({
        ...rest,
        ...dataDocument,
        auditors: [...auditors].map((it) => ({ ...it.auditor })),
      });

      this.detailData = entity;
      this.setupdocumentConfigs(dataDocument);
    });
  }

  onSubmit(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) return;

    this.isSubmitting = true;
    const {
      auditors,
      documentsPersyaratan,
      documentsPersyaratanAdministrasi,
      documentsPersyaratanTeknis,
      documentsSuratPermohonan,
      regions,
      ...rest
    } = this.form.value;

    const customPayload: KerjaKeruk = {
      ...rest,
      auditors: [...auditors].map((it) => ({
        fkAuditorId: it.id,
      })),
      documents: [
        ...documentsPersyaratan,
        ...documentsPersyaratanAdministrasi,
        ...documentsPersyaratanTeknis,
        ...documentsSuratPermohonan,
      ],
      regions: [...regions].map((it: ILocationFormRegion) => ({
        description: it.description,
        fkRegionId: it.region?.id,
      })),
    };

    this.kerjaKerukService.createOrUpdateAsync(customPayload).subscribe({
      next: (result) => {
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.form.get('id').patchValue(result);
        this.isSubmitting = false;
        this.router.navigateByUrl(
          `/layanan/keruk/kerja-keruk${this.isEvaluator ? '/evaluator-approval' : ''}`,
        );
      },
      error: (error) => {
        let message = error.error?.detail || 'Penyimpanan gagal.';
        this.notification.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  onGetDataAuditors(data: any): void {
    this.form.patchValue({ auditors: data });
  }

  setupdocumentConfigs(documentData: IDataDocument): void {
    this.documentConfigs = {
      documentsPersyaratan: getKerjaKerukDocumentConfigurations(
        this.kerjaKerukService,
        documentData.documentsPersyaratan,
        this.documentConfigTypes.documentsPersyaratan,
      ),
      documentsPersyaratanAdministrasi: getKerjaKerukDocumentConfigurations(
        this.kerjaKerukService,
        documentData.documentsPersyaratanAdministrasi,
        this.documentConfigTypes.documentsPersyaratanAdministrasi,
      ),
      documentsPersyaratanTeknis: getKerjaKerukDocumentConfigurations(
        this.kerjaKerukService,
        documentData.documentsPersyaratanTeknis,
        this.documentConfigTypes.documentsPersyaratanTeknis,
      ),
      documentsSuratPermohonan: getKerjaKerukDocumentConfigurations(
        this.kerjaKerukService,
        documentData.documentsSuratPermohonan,
        this.documentConfigTypes.documentsSuratPermohonan,
      ),
    };
  }

  fetchCompany(id: string): void {
    this.companyService.getAsync(id, { queryType: 'full' }).subscribe((company) => {
      this.selectedCompany = company;
      this.form.get('fkCompanyId').patchValue(company.id);
      this.form.get('fkOwnerId').patchValue(company.id);
    });
  }

  onCompanyRepresentativesChange(companyRepresentatives: string[]): void {
    this.form.get('companyRepresentatives').patchValue(companyRepresentatives);
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<KerjaKerukDocumentType>,
    key: string,
  ): void {
    documentUpload<KerjaKerukDocument, KerjaKerukDocumentType>(
      this.form,
      document,
      config,
      undefined,
      key,
    );
  }

  onDocumentUploadRemove(upload: Upload, key: string): void {
    documentUploadRemove<KerjaKerukDocument>(this.form, upload, key);
  }

  onChangeEquipments(data: IDregeEquipment[]): void {
    this.form.patchValue({ 'equipments': data });
  }

  onChangeLocations(data: IDredgeLocation[]): void {
    this.form.patchValue({ 'locations': data });
  }

  onChangeActivities(data: IDredgeActivity[]): void {
    this.form.patchValue({ 'activities': data });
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

  handleChangeLocation(data: ILocationFormData): void {
    this.form.patchValue({
      location: data,
    });
  }
}
