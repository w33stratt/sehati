import { Location } from '@angular/common';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { Company } from '@app/core/models/gen/company';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { Tersus } from '@app/core/models/gen/tersus';
import { AuthService } from '@app/core/services/auth.service';
import { CompanyService } from '@app/core/services/sehati/company.service';
import { SharedService } from '@app/core/services/shared.service';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Observable, ReplaySubject, Subject, filter, map, takeUntil } from 'rxjs';
import { Vessel } from '@app/core/models/gen/vessel';
import { documentValidator } from '@app/core/validators/document.validator';
import { PembongkaranInstalasiPerairanDocument } from '@app/core/models/gen/pembongkaranInstalasiPerairanDocument';
import { PembongkaranInstalasiPerairanDocumentType } from '@app/core/models/gen/pembongkaranInstalasiPerairanDocumentType';
import {
  getPembongkaranInstalasiPerairanDocumentSuratPernyataanTypes,
  getPembongkaranInstalasiPerairanDocumentPersyaratanTypes,
  getPembongkaranInstalasiPerairanDocumentHasilSurveyTypes,
  getPembongkaranInstalasiPerairanDocumentTeknisTypes,
  getPembongkaranInstalasiPerairanDocumentDataPendukungTypes,
  getPembongkaranInstalasiPerairanDocumentConfigurations,
} from '@app/modules/layanan/configs/kplp/pembongkaran-instalasi-perairan-document.config';
import { PembongkaranInstalasiPerairan } from '@app/core/models/gen/pembongkaranInstalasiPerairan';
import { PembongkaranInstalasiPerairanService } from '@app/core/services/sehati/pembongkaranInstalasiPerairan.service';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { DjplVessel } from '@app/core/models/gen/djplVessel';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

interface IDataDocument {
  documentPersyaratan: PembongkaranInstalasiPerairanDocument[];
  documentSuratPernyataan: PembongkaranInstalasiPerairanDocument[];
  documentHasilSurvey: PembongkaranInstalasiPerairanDocument[];
  documentTeknis: PembongkaranInstalasiPerairanDocument[];
  documentDataPendukung: PembongkaranInstalasiPerairanDocument[];
}

interface IDataDocumentConfig {
  documentPersyaratan: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[];
  documentSuratPernyataan: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[];
  documentHasilSurvey: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[];
  documentTeknis: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[];
  documentDataPendukung: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[];
}

interface IDataDocumentType {
  documentPersyaratan: PembongkaranInstalasiPerairanDocumentType[];
  documentSuratPernyataan: PembongkaranInstalasiPerairanDocumentType[];
  documentHasilSurvey: PembongkaranInstalasiPerairanDocumentType[];
  documentTeknis: PembongkaranInstalasiPerairanDocumentType[];
  documentDataPendukung: PembongkaranInstalasiPerairanDocumentType[];
}

@Component({
  selector: 'app-pembongkaran-instalasi-perairan-form',
  templateUrl: './pembongkaran-instalasi-perairan-form.component.html',
  styleUrl: './pembongkaran-instalasi-perairan-form.component.less',
})
export class PembongkaranInstalasiPerairanFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  form: FormGroup;
  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;
  isTokenVisible: boolean = false;
  isCategoryChangeEvent = false;
  istTersusDropdown: boolean = true;

  documentConfigs: IDataDocumentConfig = {
    documentSuratPernyataan: [],
    documentPersyaratan: [],
    documentHasilSurvey: [],
    documentTeknis: [],
    documentDataPendukung: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentSuratPernyataan: [...getPembongkaranInstalasiPerairanDocumentSuratPernyataanTypes()],
    documentPersyaratan: [...getPembongkaranInstalasiPerairanDocumentPersyaratanTypes()],
    documentHasilSurvey: [...getPembongkaranInstalasiPerairanDocumentHasilSurveyTypes()],
    documentTeknis: [...getPembongkaranInstalasiPerairanDocumentTeknisTypes()],
    documentDataPendukung: [...getPembongkaranInstalasiPerairanDocumentDataPendukungTypes()],
  };

  companyId$: Observable<string>;
  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];
  selectedVessel: Vessel;

  updateMock$: Subject<Tersus> = new Subject();

  // VIEW PROPERITES
  detailData: PembongkaranInstalasiPerairan;
  permitId: number;
  onSave: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private companyService: CompanyService,
    private permitService: PembongkaranInstalasiPerairanService,
    private authService: AuthService,
    private sharedService: SharedService,
  ) {
    this.form = this.createSalvageForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Izin Membongkar Bangunan dan atau Instalasi');

    this.setupCompanyIdListener();

    let permitId = parseInt(this.route.snapshot.params['permitId']);
    if (permitId) {
      this.fetchDetail(permitId);
    } else {
      this.setupdocumentConfigs({
        documentSuratPernyataan: [],
        documentPersyaratan: [],
        documentHasilSurvey: [],
        documentTeknis: [],
        documentDataPendukung: [],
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

  createSalvageForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      auditors: [[], [Validators.required, ArrayValidators.minLength(1)]],
      businessType: [null, [Validators.required]],
      documentSuratPernyataan: [
        [],
        [
          documentValidator<PembongkaranInstalasiPerairanDocumentType>([
            PembongkaranInstalasiPerairanDocumentType.PemohonAsPenanggungJawab,
            PembongkaranInstalasiPerairanDocumentType.BersediaBongkar,
          ]),
        ],
      ],
      documentPersyaratan: [
        [],
        [
          documentValidator<PembongkaranInstalasiPerairanDocumentType>([
            PembongkaranInstalasiPerairanDocumentType.SuratPermohonan,
            PembongkaranInstalasiPerairanDocumentType.SuratPenunjukan,
            PembongkaranInstalasiPerairanDocumentType.SuratTidakKeberatanPersilanganPipa,
            PembongkaranInstalasiPerairanDocumentType.IzinUsahaPokok,
          ]),
        ],
      ],
      documentHasilSurvey: [
        [],
        [
          documentValidator<PembongkaranInstalasiPerairanDocumentType>([
            PembongkaranInstalasiPerairanDocumentType.PosisiGeografis,
            PembongkaranInstalasiPerairanDocumentType.Bathimetry,
            PembongkaranInstalasiPerairanDocumentType.Hidrografy,
            PembongkaranInstalasiPerairanDocumentType.KondisiLapisanDasar,
          ]),
        ],
      ],
      documentTeknis: [
        [],
        [
          documentValidator<PembongkaranInstalasiPerairanDocumentType>([
            PembongkaranInstalasiPerairanDocumentType.GambarDesainBangunan,
            PembongkaranInstalasiPerairanDocumentType.LamaPelaksanaan,
            PembongkaranInstalasiPerairanDocumentType.MetodeKerja,
            PembongkaranInstalasiPerairanDocumentType.SOPPembongkaran,
            PembongkaranInstalasiPerairanDocumentType.LokasiPenyimpananHasilPembongkaran,
          ]),
        ],
      ],
      documentDataPendukung: [
        [],
        [
          documentValidator<PembongkaranInstalasiPerairanDocumentType>([
            PembongkaranInstalasiPerairanDocumentType.BARapatKoordinasi,
          ]),
        ],
      ],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      projectAddress: [null, [Validators.required]],
      vessel: [null, []],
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

  fetchDetail(id: number): void {
    this.permitService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
      this.companies = [entity.company];

      const { auditors, documents, vessels, ...rest } = entity;
      const dataDocument = {
        documentSuratPernyataan: [...documents].filter((it) =>
          this.documentConfigTypes.documentSuratPernyataan.includes(it.type),
        ),
        documentPersyaratan: [...documents].filter((it) =>
          this.documentConfigTypes.documentPersyaratan.includes(it.type),
        ),
        documentHasilSurvey: [...documents].filter((it) =>
          this.documentConfigTypes.documentHasilSurvey.includes(it.type),
        ),
        documentTeknis: [...documents].filter((it) =>
          this.documentConfigTypes.documentTeknis.includes(it.type),
        ),
        documentDataPendukung: [...documents].filter((it) =>
          this.documentConfigTypes.documentDataPendukung.includes(it.type),
        ),
      };

      const vessel: DjplVessel | null = (() => {
        if (vessels?.length) {
          const { djplVesselId, ...rest } = vessels[0];

          return {
            ...rest,
            id: djplVesselId,
          };
        }

        return null;
      })();

      this.form.patchValue({
        ...rest,
        ...dataDocument,
        vessel,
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
      documentSuratPernyataan,
      documentPersyaratan,
      documentHasilSurvey,
      documentTeknis,
      documentDataPendukung,
      vessel,
      ...rest
    } = this.form.value;

    const customPayload: PembongkaranInstalasiPerairan = {
      ...rest,
      auditors: [...auditors].map((it) => ({
        fkAuditorId: it.id,
      })),
      documents: [
        ...documentSuratPernyataan,
        ...documentPersyaratan,
        ...documentHasilSurvey,
        ...documentTeknis,
        ...documentDataPendukung,
      ],
      vessels: vessel
        ? [
            {
              djplVesselId: vessel.id,
              ownerName: vessel.ownerName,
              name: vessel.name,
              registrationNumber: vessel.registrationNumber,
            },
          ]
        : [],
    };

    this.permitService.createOrUpdateAsync(customPayload).subscribe({
      next: (result) => {
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.form.get('id').patchValue(result);
        this.isSubmitting = false;
        this.router.navigateByUrl('/layanan/pba/pembongkaran-instalasi-perairan');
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
      documentSuratPernyataan: getPembongkaranInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentSuratPernyataan,
        this.documentConfigTypes.documentSuratPernyataan,
      ),
      documentPersyaratan: getPembongkaranInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentPersyaratan,
        this.documentConfigTypes.documentPersyaratan,
      ),
      documentHasilSurvey: getPembongkaranInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentHasilSurvey,
        this.documentConfigTypes.documentHasilSurvey,
      ),
      documentTeknis: getPembongkaranInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentTeknis,
        this.documentConfigTypes.documentTeknis,
      ),
      documentDataPendukung: getPembongkaranInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentDataPendukung,
        this.documentConfigTypes.documentDataPendukung,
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
    config: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>,
    key: string,
  ): void {
    documentUpload<
      PembongkaranInstalasiPerairanDocument,
      PembongkaranInstalasiPerairanDocumentType
    >(this.form, document, config, undefined, key);
  }

  onDocumentUploadRemove(upload: Upload, key: string): void {
    documentUploadRemove<PembongkaranInstalasiPerairanDocument>(this.form, upload, key);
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
}
