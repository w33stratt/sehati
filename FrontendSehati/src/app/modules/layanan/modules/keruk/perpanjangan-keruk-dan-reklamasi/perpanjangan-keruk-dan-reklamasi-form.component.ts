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
import { documentValidator } from '@app/core/validators/document.validator';
import { DredgingPermitType } from '@app/core/models/gen/dredgingPermitType';
import { DumpingLocationType } from '@app/core/models/gen/dumpingLocationType';
import { KerjaKerukEquipment } from '@app/core/models/gen/kerjaKerukEquipment';
import { KerjaKerukActivity } from '@app/core/models/gen/kerjaKerukActivity';
import { KerjaKerukReklamasi } from '@app/core/models/gen/kerjaKerukReklamasi';
import { KerjaKerukReklamasiDocument } from '@app/core/models/gen/kerjaKerukReklamasiDocument';
import { KerjaKerukReklamasiDocumentType } from '@app/core/models/gen/kerjaKerukReklamasiDocumentType';
import { KerjaKerukLocation } from '@app/core/models/gen/kerjaKerukLocation';
import {
  ILocationFormData,
  ILocationFormRegion,
} from '@app/modules/shared-layanan/components/location-form/location-form.component';
import { DredgingPortType } from '@app/core/models/gen/dredgingPortType';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { DredgingLocationType } from '@app/core/models/gen/dredgingLocationType';
import {
  getPerpanjanganKerukDanReklamasiDocumentConfigurations,
  getPerpanjanganKerukDanReklamasiDokumenPersyaratan,
  getPerpanjanganKerukDanReklamasiDokumenPersyaratanAdministrasi,
  getPerpanjanganKerukDanReklamasiSuratPermohonan,
} from '@app/modules/layanan/configs/keruk/perpanjangan-keruk-dan-reklamasi.config';
import { PerpanjanganKerjaKerukReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaKerukReklamasi.service';
import { PerpanjanganKerjaKerukReklamasiTask } from '@app/core/models/gen/perpanjanganKerjaKerukReklamasiTask';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

interface IDataDocument {
  documentsPersyaratan: KerjaKerukReklamasiDocument[];
  documentsSuratPermohonan: KerjaKerukReklamasiDocument[];
  documentsPersyaratanAdministrasi: KerjaKerukReklamasiDocument[];
}

interface IDataDocumentConfig {
  documentsPersyaratan: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsSuratPermohonan: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsPersyaratanAdministrasi: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
}

interface IDataDocumentType {
  documentsPersyaratan: KerjaKerukReklamasiDocumentType[];
  documentsSuratPermohonan: KerjaKerukReklamasiDocumentType[];
  documentsPersyaratanAdministrasi: KerjaKerukReklamasiDocumentType[];
}

@Component({
  selector: 'app-perpanjangan-keruk-dan-reklamasi-form',
  templateUrl: './perpanjangan-keruk-dan-reklamasi-form.component.html',
  styleUrl: './perpanjangan-keruk-dan-reklamasi-form.component.less',
})
export class PerpanjanganKerukDanReklamasiFormComponent implements OnInit, OnDestroy {
  DredgingLocationType = DredgingLocationType;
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
    documentsSuratPermohonan: [],
    documentsPersyaratanAdministrasi: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsPersyaratan: [...getPerpanjanganKerukDanReklamasiDokumenPersyaratan()],
    documentsSuratPermohonan: [...getPerpanjanganKerukDanReklamasiSuratPermohonan()],
    documentsPersyaratanAdministrasi: [
      ...getPerpanjanganKerukDanReklamasiDokumenPersyaratanAdministrasi(),
    ],
  };

  companyId$: Observable<string>;
  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  // VIEW PROPERITES
  detailData: KerjaKerukReklamasi;
  isEvaluator = false;
  PerpanjanganKerjaKerukReklamasiTask = PerpanjanganKerjaKerukReklamasiTask;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private companyService: CompanyService,
    private permitService: PerpanjanganKerjaKerukReklamasiService,
    private authService: AuthService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
  ) {
    this.form = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.isEvaluator =
      this.route.snapshot.data.task === PerpanjanganKerjaKerukReklamasiTask.EvaluatorApproval;
    this.sharedService.setTitle('Form Perpanjangan Kerja Keruk dan Reklamasi');

    if (!this.isEvaluator) {
      this.form.get('nauticalChartNumber').disable({
        onlySelf: true,
      });
    }

    this.setupCompanyIdListener();

    let id = parseInt(this.route.snapshot.params['permitId']);
    if (id) {
      this.fetchDetail(id);
    } else {
      this.setupdocumentConfigs({
        documentsPersyaratan: [],
        documentsSuratPermohonan: [],
        documentsPersyaratanAdministrasi: [],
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
      activities: [[], [ArrayValidators.minLength(1)]],
      waterReclamationArea: [null, [Validators.required]],
      auditors: [[], [Validators.required, ArrayValidators.minLength(1)]],
      businessType: [null, [Validators.required]],
      activityIssuer: [null, [Validators.required]],
      activityDocDate: [null, [Validators.required]],
      activityDocNumber: [null, [Validators.required]],
      documentsPersyaratan: [
        [],
        [
          documentValidator<KerjaKerukReklamasiDocumentType>([
            KerjaKerukReklamasiDocumentType.PersetujuanKerjaKerukReklamasiSebelumnya,
            KerjaKerukReklamasiDocumentType.DokumenLingkungan,
            KerjaKerukReklamasiDocumentType.ProgresTerakhirKerjaKerukReklamasi,
            KerjaKerukReklamasiDocumentType.KontrakKerja,
            KerjaKerukReklamasiDocumentType.AlasanKeterlambatan,
            KerjaKerukReklamasiDocumentType.PertimbanganPelabuhanSetempat,
            KerjaKerukReklamasiDocumentType.JadwalProyek,
          ]),
        ],
      ],
      documentsSuratPermohonan: [
        [],
        [
          documentValidator<KerjaKerukReklamasiDocumentType>(
            this.documentConfigTypes.documentsSuratPermohonan,
          ),
        ],
      ],
      documentsPersyaratanAdministrasi: [
        [],
        [
          documentValidator<KerjaKerukReklamasiDocumentType>(
            this.documentConfigTypes.documentsPersyaratanAdministrasi,
          ),
        ],
      ],
      // dredgingLocationType: [null, [Validators.required]],
      // finalPoolDepth: [null, [Validators.required]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      id: [0, [Validators.required]],
      // initialPoolDepth: [null, [Validators.required]],
      kbliId: [null, [Validators.required]],
      kerukEquipments: [[], [Validators.required, ArrayValidators.minLength(1)]],
      // kerukProjectAddress: [null, [Validators.required]],
      kerukRegions: [[], [ArrayValidators.minLength(1)]],
      locations: [[], [Validators.required, ArrayValidators.minLength(1)]],
      nauticalChartNumber: [null, [Validators.required]],
      permitType: [null, [Validators.required]],
      // port: [null, [Validators.required]],
      reklamasiEquipments: [[], [Validators.required, ArrayValidators.minLength(1)]],
      // reklamasiProjectAddress: [null, [Validators.required]],
      reklamasiRegions: [[], [ArrayValidators.minLength(1)]],
      remainingReclamationMaterialVolume: [null, [Validators.required]],
      remainingWaterReclamationArea: [null, [Validators.required]],
      totalVolume: [null, [Validators.required]],
      personInCharge: [null, [Validators.required]],
      dredgeObject: [null, [Validators.required]],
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

  handleSetFormValue(data: KerjaKerukReklamasi): void {
    const { auditors, documents, projectRegion, source, ...rest } = data;
    const dataDocument = {
      documentsPersyaratan: [...documents].filter((it) =>
        this.documentConfigTypes.documentsPersyaratan.includes(it.type),
      ),
      documentsSuratPermohonan: [...documents].filter((it) =>
        this.documentConfigTypes.documentsSuratPermohonan.includes(it.type),
      ),
      documentsPersyaratanAdministrasi: [...documents].filter((it) =>
        this.documentConfigTypes.documentsPersyaratanAdministrasi.includes(it.type),
      ),
    };

    this.form.patchValue({
      ...rest,
      ...dataDocument,
      auditors: [...auditors].map((it) => ({ ...it.auditor })),
      city: projectRegion?.parent ?? null,
      province: projectRegion?.parent?.parent ?? null,
      subdistrict: projectRegion,
      dredgeObject: source
        ? {
            id: source.id,
            number: source.number,
          }
        : null,
    });

    this.detailData = data;
    this.setupdocumentConfigs(dataDocument);
  }

  fetchDetail(id: any): void {
    this.permitService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
      this.companies = [entity.company];

      this.handleSetFormValue(entity);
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
      documentsSuratPermohonan,
      dredgeObject,
      kerukRegions,
      port,
      reklamasiRegions,
      ...rest
    } = this.form.value;

    const customPayload: KerjaKerukReklamasi = {
      ...rest,
      auditors: [...auditors].map((it) => ({
        fkAuditorId: it.id,
      })),
      documents: [
        ...documentsPersyaratan,
        ...documentsPersyaratanAdministrasi,
        ...documentsSuratPermohonan,
      ],
      kerukRegions: [...kerukRegions].map((it: ILocationFormRegion) => ({
        description: it.description,
        fkRegionId: it.region?.id,
      })),
      reklamasiRegions: [...reklamasiRegions].map((it: ILocationFormRegion) => ({
        description: it.description,
        fkRegionId: it.region?.id,
      })),
      ...(port?.id && {
        fkPortId: port.id,
      }),
      ...(!this.isEvaluator && {
        nauticalChartNumber: this.detailData?.nauticalChartNumber ?? null,
      }),
      fkRenewalSourceId: dredgeObject?.id ?? null,
    };

    this.permitService.createOrUpdateAsync(customPayload).subscribe({
      next: (result) => {
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.form.get('id').patchValue(result);
        this.isSubmitting = false;
        this.router.navigateByUrl(
          `/layanan/keruk/perpanjangan-keruk-dan-reklamasi${this.isEvaluator ? '/evaluator-approval' : ''}`,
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
      documentsPersyaratan: getPerpanjanganKerukDanReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsPersyaratan,
        this.documentConfigTypes.documentsPersyaratan,
      ),
      documentsSuratPermohonan: getPerpanjanganKerukDanReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsSuratPermohonan,
        this.documentConfigTypes.documentsSuratPermohonan,
      ),
      documentsPersyaratanAdministrasi: getPerpanjanganKerukDanReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsPersyaratanAdministrasi,
        this.documentConfigTypes.documentsPersyaratanAdministrasi,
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
    config: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>,
    key: string,
  ): void {
    documentUpload<KerjaKerukReklamasiDocument, KerjaKerukReklamasiDocumentType>(
      this.form,
      document,
      config,
      undefined,
      key,
    );
  }

  onDocumentUploadRemove(upload: Upload, key: string): void {
    documentUploadRemove<KerjaKerukReklamasiDocument>(this.form, upload, key);
  }

  onChangeEquipments(data: KerjaKerukEquipment[], type: 'dredging' | 'reclamation'): void {
    this.form.patchValue({
      [type === 'dredging' ? 'kerukEquipments' : 'reklamasiEquipments']: data,
    });
  }

  onChangeLocations(data: KerjaKerukLocation[]): void {
    this.form.patchValue({ 'locations': data });
  }

  onChangeActivities(data: KerjaKerukActivity[]): void {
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

  handleDredgeObjectChange(data: KerjaKerukReklamasi | null): void {
    this.setupdocumentConfigs({
      documentsPersyaratan: [],
      documentsSuratPermohonan: [],
      documentsPersyaratanAdministrasi: [],
    });

    this.permitService.getAsync(data.id, { queryType: 'full' }).subscribe((entity) => {
      this.companies = [entity.company];

      this.handleSetFormValue({
        ...entity,
        lastStatus: this.detailData.lastStatus,
        source: data,
        id: this.detailData.id,
      });
    });
  }
}
