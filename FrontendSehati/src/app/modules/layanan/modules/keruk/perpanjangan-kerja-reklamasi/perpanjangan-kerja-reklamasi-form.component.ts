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
import { Region } from '@app/core/models/gen/region';
import { ILocationFormData } from '@app/modules/shared-layanan/components/location-form/location-form.component';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { KerjaReklamasiDocument } from '@app/core/models/gen/kerjaReklamasiDocument';
import { KerjaReklamasiDocumentType } from '@app/core/models/gen/kerjaReklamasiDocumentType';
import { KerjaReklamasiRegions } from '@app/core/models/gen/kerjaReklamasiRegions';
import { IDregeEquipment } from '../components/dredge-tool-list/dredge-tool-list.component';
import { IDredgeLocation } from '../components/dredge-location-list/dredge-location-list.component';
import { IDredgeActivity } from '../components/dredge-activity-list/dredge-activity-list.component';
import { InvestmentStatus } from '@app/core/models/gen/investmentStatus';
import { DredgingPortType } from '@app/core/models/gen/dredgingPortType';
import {
  getPerpanjanganKerjaReklamasiDocumentConfigurations,
  getPerpanjanganKerjaReklamasiDokumenPersyaratan,
  getPerpanjanganKerjaReklamasiDokumenPersyaratanAdministrasi,
  getPerpanjanganKerjaReklamasiSuratPermohonan,
} from '@app/modules/layanan/configs/keruk/perpanjangan-kerja-reklamasi-document.config';
import { PerpanjanganKerjaReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaReklamasi.service';
import { PerpanjanganKerjaReklamasiTask } from '@app/core/models/gen/perpanjanganKerjaReklamasiTask';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

interface IDataDocument {
  documentsPersyaratan: KerjaReklamasiDocument[];
  documentsSuratPermohonan: KerjaReklamasiDocument[];
  documentsPersyaratanAdministrasi: KerjaReklamasiDocument[];
}

interface IDataDocumentConfig {
  documentsPersyaratan: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
  documentsSuratPermohonan: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
  documentsPersyaratanAdministrasi: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
}

interface IDataDocumentType {
  documentsPersyaratan: KerjaReklamasiDocumentType[];
  documentsSuratPermohonan: KerjaReklamasiDocumentType[];
  documentsPersyaratanAdministrasi: KerjaReklamasiDocumentType[];
}

@Component({
  selector: 'app-perpanjangan-kerja-reklamasi-form',
  templateUrl: './perpanjangan-kerja-reklamasi-form.component.html',
  styleUrl: './perpanjangan-kerja-reklamasi-form.component.less',
})
export class PerpanjanganKerjaReklamasiFormComponent implements OnInit, OnDestroy {
  DredgingPortType = DredgingPortType;
  DredgingPermitType = DredgingPermitType;
  DumpingLocationType = DumpingLocationType;
  InvestmentStatus = InvestmentStatus;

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
    documentsPersyaratan: [...getPerpanjanganKerjaReklamasiDokumenPersyaratan()],
    documentsSuratPermohonan: [...getPerpanjanganKerjaReklamasiSuratPermohonan()],
    documentsPersyaratanAdministrasi: [
      ...getPerpanjanganKerjaReklamasiDokumenPersyaratanAdministrasi(),
    ],
  };

  companyId$: Observable<string>;
  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  // VIEW PROPERITES
  detailData: KerjaReklamasi;
  isEvaluator = false;
  PerpanjanganKerjaReklamasiTask = PerpanjanganKerjaReklamasiTask;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private companyService: CompanyService,
    private permitService: PerpanjanganKerjaReklamasiService,
    private authService: AuthService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
  ) {
    this.form = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.isEvaluator =
      this.route.snapshot.data.task === PerpanjanganKerjaReklamasiTask.EvaluatorApproval;
    this.sharedService.setTitle('Form Perpanjangan Kerja Reklamasi');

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
      // activities: [[], [Validators.required]],
      auditors: [[], [Validators.required]],
      businessType: [null, [Validators.required]],
      // cashCapital: [null, [Validators.required]],
      activityIssuer: [null, [Validators.required]],
      activityDocDate: [null, [Validators.required]],
      activityDocNumber: [null, [Validators.required]],
      // deedApprovalNumber: [null, [Validators.required]],
      documentsPersyaratan: [
        [],
        [
          documentValidator<KerjaReklamasiDocumentType>([
            KerjaReklamasiDocumentType.PersetujuanPekerjaanReklamasiSebelumnya,
            KerjaReklamasiDocumentType.DokumenLingkungan,
            KerjaReklamasiDocumentType.LaporanProgressTerakhir,
            KerjaReklamasiDocumentType.KontrakKerja,
            KerjaReklamasiDocumentType.JustifikasiKeterlambatan,
            KerjaReklamasiDocumentType.PertimbanganAspekKeselamatan,
            KerjaReklamasiDocumentType.JadwalProyek,
          ]),
        ],
      ],
      documentsSuratPermohonan: [
        [],
        [
          documentValidator<KerjaReklamasiDocumentType>([
            KerjaReklamasiDocumentType.SuratPermohonan,
          ]),
        ],
      ],
      documentsPersyaratanAdministrasi: [
        [],
        [
          documentValidator<KerjaReklamasiDocumentType>(
            this.documentConfigTypes.documentsPersyaratanAdministrasi,
          ),
        ],
      ],
      equipments: [[], [Validators.required]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      id: [0, [Validators.required]],
      // investmentStatus: [null, [Validators.required]],
      kbliId: [null, [Validators.required]],
      locations: [[], [ArrayValidators.minLength(1)]],
      nauticalChartNumber: [null, [Validators.required]],
      // oldDeedNumber: [null, [Validators.required]],
      permitType: [null, [Validators.required]],
      portType: [null, [Validators.required]],
      // port: [null, [Validators.required]],
      // projectAddress: [null, [Validators.required]],
      reclamationArea: [null, [Validators.required]],
      reclamationMaterialArea: [null, [Validators.required]],
      remainingReclamationMaterialVolume: [null, [Validators.required]],
      remainingWaterReclamationArea: [null, [Validators.required]],
      regions: [[], [ArrayValidators.minLength(1)]],
      // totalAuthorizedCapital: [null, [Validators.required]],
      // totalIssuedCapital: [null, [Validators.required]],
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

  handleSetFormValue(data: KerjaReklamasi): void {
    const { auditors, documents, source, ...rest } = data;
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
      documentsSuratPermohonan,
      documentsPersyaratanAdministrasi,
      dredgeObject,
      port,
      regions,
      subdistrict,
      ...rest
    } = this.form.value;

    const customPayload: KerjaReklamasi = {
      ...rest,
      auditors: [...auditors].map((it) => ({
        fkAuditorId: it.id,
      })),
      documents: [
        ...documentsPersyaratan,
        ...documentsPersyaratanAdministrasi,
        ...documentsSuratPermohonan,
      ],
      fkProjectRegionId: subdistrict?.id,
      regions: [...regions].map((it: KerjaReklamasiRegions) => ({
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
          `/layanan/keruk/perpanjangan-kerja-reklamasi${this.isEvaluator ? '/evaluator-approval' : ''}`,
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
      documentsPersyaratan: getPerpanjanganKerjaReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsPersyaratan,
        this.documentConfigTypes.documentsPersyaratan,
      ),
      documentsSuratPermohonan: getPerpanjanganKerjaReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsSuratPermohonan,
        this.documentConfigTypes.documentsSuratPermohonan,
      ),
      documentsPersyaratanAdministrasi: getPerpanjanganKerjaReklamasiDocumentConfigurations(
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
    config: DocumentUploadConfiguration<KerjaReklamasiDocumentType>,
    key: string,
  ): void {
    documentUpload<KerjaReklamasiDocument, KerjaReklamasiDocumentType>(
      this.form,
      document,
      config,
      undefined,
      key,
    );
  }

  onDocumentUploadRemove(upload: Upload, key: string): void {
    documentUploadRemove<KerjaReklamasiDocument>(this.form, upload, key);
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

  onChangeRegion(selected: Region | null, type: 'city' | 'province' | 'subdistrict'): void {
    this.form.patchValue({ [type]: selected });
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

  handleDredgeObjectChange(data: KerjaReklamasi | null): void {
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
