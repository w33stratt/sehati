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
import { KerjaKerukReklamasiService } from '@app/core/services/sehati/kerjaKerukReklamasi.service';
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
  getKerukDanReklamasiDocumentConfigurations,
  getKerukDanReklamasiDokumenPersyaratan,
  getKerukDanReklamasiDokumenPersyaratanAdministrasi,
  getKerukDanReklamasiDokumenTeknis,
  getKerukDanReklamasiSuratPermohonan,
} from '@app/modules/layanan/configs/keruk/keruk-dan-reklamasi.config';
import { KerjaKerukReklamasiTask } from '@app/core/models/gen/kerjaKerukReklamasiTask';
import { Upload } from '@app/core/models/gen/upload';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';

interface IDataDocument {
  documentsPersyaratan: KerjaKerukReklamasiDocument[];
  documentsPersyaratanAdministrasi: KerjaKerukReklamasiDocument[];
  documentsSuratPermohonan: KerjaKerukReklamasiDocument[];
  documentsTeknis: KerjaKerukReklamasiDocument[];
}

interface IDataDocumentConfig {
  documentsPersyaratan: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsPersyaratanAdministrasi: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsSuratPermohonan: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsTeknis: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
}

interface IDataDocumentType {
  documentsPersyaratan: KerjaKerukReklamasiDocumentType[];
  documentsPersyaratanAdministrasi: KerjaKerukReklamasiDocumentType[];
  documentsSuratPermohonan: KerjaKerukReklamasiDocumentType[];
  documentsTeknis: KerjaKerukReklamasiDocumentType[];
}

@Component({
  selector: 'app-keruk-dan-reklamasi-form',
  templateUrl: './keruk-dan-reklamasi-form.component.html',
  styleUrl: './keruk-dan-reklamasi-form.component.less',
})
export class KerukDanReklamasiFormComponent implements OnInit, OnDestroy {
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
    documentsPersyaratanAdministrasi: [],
    documentsSuratPermohonan: [],
    documentsTeknis: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsPersyaratan: [...getKerukDanReklamasiDokumenPersyaratan()],
    documentsPersyaratanAdministrasi: [...getKerukDanReklamasiDokumenPersyaratanAdministrasi()],
    documentsSuratPermohonan: [...getKerukDanReklamasiSuratPermohonan()],
    documentsTeknis: [...getKerukDanReklamasiDokumenTeknis()],
  };

  companyId$: Observable<string>;
  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  // VIEW PROPERITES
  detailData: KerjaKerukReklamasi;
  isEvaluator = false;
  KerjaKerukReklamasiTask = KerjaKerukReklamasiTask;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private companyService: CompanyService,
    private kerjaKerukReklamasiService: KerjaKerukReklamasiService,
    private authService: AuthService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
  ) {
    this.form = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.isEvaluator = this.route.snapshot.data.task === KerjaKerukReklamasiTask.EvaluatorApproval;
    this.sharedService.setTitle('Form Persetujuan Pekerjaan Pengerukan dan Reklamasi');

    this.setupCompanyIdListener();

    let id = parseInt(this.route.snapshot.params['permitId']);
    if (id) {
      this.fetchDetail(id);
    } else {
      this.setupdocumentConfigs({
        documentsPersyaratan: [],
        documentsPersyaratanAdministrasi: [],
        documentsSuratPermohonan: [],
        documentsTeknis: [],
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
            KerjaKerukReklamasiDocumentType.KontrakKerja,
            KerjaKerukReklamasiDocumentType.PernyataanHakPengelolaan,
            KerjaKerukReklamasiDocumentType.Pernyataan5Persen,
            KerjaKerukReklamasiDocumentType.PernyataanPenggunaanLahan,
            KerjaKerukReklamasiDocumentType.PertimbanganAspekKeselamatan,
            KerjaKerukReklamasiDocumentType.PertimbanganPelabuhanSetempat,
            KerjaKerukReklamasiDocumentType.PertimbanganWalikota,
            KerjaKerukReklamasiDocumentType.PetaPengerukanReklamasi,
            KerjaKerukReklamasiDocumentType.LegalitasPemilikKegiatan,
            KerjaKerukReklamasiDocumentType.ProposalKerukReklamasi,
          ]),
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
      documentsSuratPermohonan: [
        [],
        [
          documentValidator<KerjaKerukReklamasiDocumentType>(
            this.documentConfigTypes.documentsSuratPermohonan,
          ),
        ],
      ],
      documentsTeknis: [
        [],
        [
          documentValidator<KerjaKerukReklamasiDocumentType>([
            KerjaKerukReklamasiDocumentType.PetaKedalaman,
            KerjaKerukReklamasiDocumentType.ProfilPotongan,
            KerjaKerukReklamasiDocumentType.AlinyemenAlurPelayaran,
            KerjaKerukReklamasiDocumentType.KemiringanAlurPelayaran,
            KerjaKerukReklamasiDocumentType.PenyelidikanTanah,
            KerjaKerukReklamasiDocumentType.LokasiReklamasi,
            KerjaKerukReklamasiDocumentType.DokumenLingkungan,
          ]),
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
      totalVolume: [null, [Validators.required]],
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
    this.kerjaKerukReklamasiService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
      this.companies = [entity.company];

      const { auditors, documents, projectRegion, ...rest } = entity;
      const dataDocument = {
        documentsPersyaratan: [...documents].filter((it) =>
          this.documentConfigTypes.documentsPersyaratan.includes(it.type),
        ),
        documentsPersyaratanAdministrasi: [...documents].filter((it) =>
          this.documentConfigTypes.documentsPersyaratanAdministrasi.includes(it.type),
        ),
        documentsSuratPermohonan: [...documents].filter((it) =>
          this.documentConfigTypes.documentsSuratPermohonan.includes(it.type),
        ),
        documentsTeknis: [...documents].filter((it) =>
          this.documentConfigTypes.documentsTeknis.includes(it.type),
        ),
      };

      this.form.patchValue({
        ...rest,
        ...dataDocument,
        auditors: [...auditors].map((it) => ({ ...it.auditor })),
        city: projectRegion?.parent ?? null,
        province: projectRegion?.parent?.parent ?? null,
        subdistrict: projectRegion,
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
      documentsSuratPermohonan,
      documentsPersyaratan,
      documentsPersyaratanAdministrasi,
      documentsTeknis,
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
      documents: [...documentsSuratPermohonan, ...documentsPersyaratan, ...documentsPersyaratanAdministrasi, ...documentsTeknis],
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
    };

    this.kerjaKerukReklamasiService.createOrUpdateAsync(customPayload).subscribe({
      next: (result) => {
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.form.get('id').patchValue(result);
        this.isSubmitting = false;
        this.router.navigateByUrl(
          `/layanan/keruk/keruk-dan-reklamasi${this.isEvaluator ? '/evaluator-approval' : ''}`,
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
      documentsPersyaratan: getKerukDanReklamasiDocumentConfigurations(
        this.kerjaKerukReklamasiService,
        documentData.documentsPersyaratan,
        this.documentConfigTypes.documentsPersyaratan,
      ),
      documentsPersyaratanAdministrasi: getKerukDanReklamasiDocumentConfigurations(
        this.kerjaKerukReklamasiService,
        documentData.documentsPersyaratanAdministrasi,
        this.documentConfigTypes.documentsPersyaratanAdministrasi,
      ),
      documentsSuratPermohonan: getKerukDanReklamasiDocumentConfigurations(
        this.kerjaKerukReklamasiService,
        documentData.documentsSuratPermohonan,
        this.documentConfigTypes.documentsSuratPermohonan,
      ),
      documentsTeknis: getKerukDanReklamasiDocumentConfigurations(
        this.kerjaKerukReklamasiService,
        documentData.documentsTeknis,
        this.documentConfigTypes.documentsTeknis,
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
}
