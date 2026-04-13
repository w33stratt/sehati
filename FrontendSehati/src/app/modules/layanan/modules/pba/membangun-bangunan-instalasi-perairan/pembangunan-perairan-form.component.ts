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
import {
  Observable,
  ReplaySubject,
  Subject,
  debounceTime,
  filter,
  forkJoin,
  map,
  pairwise,
  startWith,
  takeUntil,
} from 'rxjs';
import { Vessel } from '@app/core/models/gen/vessel';
import { documentValidator } from '@app/core/validators/document.validator';
import { PembangunanInstalasiPerairan } from '@app/core/models/gen/pembangunanInstalasiPerairan';
import { PembangunanInstalasiPerairanDocument } from '@app/core/models/gen/pembangunanInstalasiPerairanDocument';
import { PembangunanInstalasiPerairanDocumentType } from '@app/core/models/gen/pembangunanInstalasiPerairanDocumentType';
import { PembangunanInstalasiPerairanService } from '@app/core/services/sehati/pembangunanInstalasiPerairan.service';
import {
  getPembangunanInstalasiPerairanDocumentConfigurations,
  getPembangunanInstalasiPerairanDokumenDataPendukungTypes,
  getPembangunanInstalasiPerairanDokumenHasilKajianTypes,
  getPembangunanInstalasiPerairanDokumenHasilSurveyTypes,
  getPembangunanInstalasiPerairanDokumenSuratPernyataanTypes,
  getPembangunanInstalasiPerairanDokumenTeknisTypes,
  getPembangunanInstalasiPerairanDokumenUntukIzinMembangunTypes,
  getSPembangunanInstalasiPerairanDokumenPersyaratanTypes,
} from '@app/modules/layanan/configs/kplp/izin-membangun-bangunan-instalasi-perairan-document.config';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { DjplVessel } from '@app/core/models/gen/djplVessel';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

interface IDataDocument {
  documentSuratPernyataan: PembangunanInstalasiPerairanDocument[];
  documentPersyaratan: PembangunanInstalasiPerairanDocument[];
  documentIzinMembangunInstalasi: PembangunanInstalasiPerairanDocument[];
  documentHasilSurvey: PembangunanInstalasiPerairanDocument[];
  documentTeknis: PembangunanInstalasiPerairanDocument[];
  documentHasilKajian: PembangunanInstalasiPerairanDocument[];
  documentDataPendukung: PembangunanInstalasiPerairanDocument[];
}

interface IDataDocumentConfig {
  documentSuratPernyataan: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentPersyaratan: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentIzinMembangunInstalasi: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentHasilSurvey: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentTeknis: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentHasilKajian: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentDataPendukung: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
}

interface IDataDocumentType {
  documentSuratPernyataan: PembangunanInstalasiPerairanDocumentType[];
  documentPersyaratan: PembangunanInstalasiPerairanDocumentType[];
  documentIzinMembangunInstalasi: PembangunanInstalasiPerairanDocumentType[];
  documentHasilSurvey: PembangunanInstalasiPerairanDocumentType[];
  documentTeknis: PembangunanInstalasiPerairanDocumentType[];
  documentHasilKajian: PembangunanInstalasiPerairanDocumentType[];
  documentDataPendukung: PembangunanInstalasiPerairanDocumentType[];
}

@Component({
  selector: 'app-pembangunan-perairan-form',
  templateUrl: './pembangunan-perairan-form.component.html',
  styleUrl: './pembangunan-perairan-form.component.less',
})
export class PembangunanInstalasiPerairanFormComponent implements OnInit, OnDestroy {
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
    documentIzinMembangunInstalasi: [],
    documentHasilSurvey: [],
    documentTeknis: [],
    documentHasilKajian: [],
    documentDataPendukung: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentSuratPernyataan: [...getPembangunanInstalasiPerairanDokumenSuratPernyataanTypes()],
    documentPersyaratan: [...getSPembangunanInstalasiPerairanDokumenPersyaratanTypes()],
    documentIzinMembangunInstalasi: [
      ...getPembangunanInstalasiPerairanDokumenUntukIzinMembangunTypes(),
    ],
    documentHasilSurvey: [...getPembangunanInstalasiPerairanDokumenHasilSurveyTypes()],
    documentTeknis: [...getPembangunanInstalasiPerairanDokumenTeknisTypes()],
    documentHasilKajian: [...getPembangunanInstalasiPerairanDokumenHasilKajianTypes()],
    documentDataPendukung: [...getPembangunanInstalasiPerairanDokumenDataPendukungTypes()],
  };

  companyId$: Observable<string>;
  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];
  selectedVessel: Vessel;

  updateMock$: Subject<Tersus> = new Subject();

  // VIEW PROPERITES
  detailData: PembangunanInstalasiPerairan;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private companyService: CompanyService,
    private permitService: PembangunanInstalasiPerairanService,
    private authService: AuthService,
    private sharedService: SharedService,
  ) {
    this.form = this.createSalvageForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Izin Membangun Bangunan Instalasi di Perairan');

    this.setupCompanyIdListener();

    let permitId = parseInt(this.route.snapshot.params['permitId']);
    if (permitId) {
      this.fetchDetail(permitId);
    } else {
      this.setupdocumentConfigs({
        documentSuratPernyataan: [],
        documentPersyaratan: [],
        documentIzinMembangunInstalasi: [],
        documentHasilSurvey: [],
        documentTeknis: [],
        documentHasilKajian: [],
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
          documentValidator<PembangunanInstalasiPerairanDocumentType>([
            PembangunanInstalasiPerairanDocumentType.PemohonAsPenanggungJawab,
            PembangunanInstalasiPerairanDocumentType.BersediaBongkar,
            PembangunanInstalasiPerairanDocumentType.LamaPemanfaatan,
          ]),
        ],
      ],
      documentPersyaratan: [
        [],
        [
          documentValidator<PembangunanInstalasiPerairanDocumentType>([
            PembangunanInstalasiPerairanDocumentType.SuratPermohonan,
            PembangunanInstalasiPerairanDocumentType.CopyAktaPendirian,
            PembangunanInstalasiPerairanDocumentType.CopyNPWP,
            PembangunanInstalasiPerairanDocumentType.CopyKeteranganDomisili,
            PembangunanInstalasiPerairanDocumentType.BAPeninjauan,
            PembangunanInstalasiPerairanDocumentType.SuratPenunjukan,
            PembangunanInstalasiPerairanDocumentType.IzinUsahaPokok,
          ]),
        ],
      ],
      documentIzinMembangunInstalasi: [[], []],
      documentHasilSurvey: [
        [],
        [
          documentValidator<PembangunanInstalasiPerairanDocumentType>([
            PembangunanInstalasiPerairanDocumentType.PosisiGeografis,
            PembangunanInstalasiPerairanDocumentType.Bathimetry,
            PembangunanInstalasiPerairanDocumentType.Hidrografy,
            PembangunanInstalasiPerairanDocumentType.KondisiLapisanDasar,
            PembangunanInstalasiPerairanDocumentType.KoordinatPendaratan,
          ]),
        ],
      ],
      documentTeknis: [
        [],
        [
          documentValidator<PembangunanInstalasiPerairanDocumentType>([
            PembangunanInstalasiPerairanDocumentType.PerhitunganTeknis,
            PembangunanInstalasiPerairanDocumentType.LamaPelaksanaan,
            PembangunanInstalasiPerairanDocumentType.MetodeKerja,
            PembangunanInstalasiPerairanDocumentType.RekomendasiKeselamatan,
            PembangunanInstalasiPerairanDocumentType.RekomendasiDistrik,
            PembangunanInstalasiPerairanDocumentType.StudiLingkungan,
          ]),
        ],
      ],
      documentHasilKajian: [[], []],
      documentDataPendukung: [[], []],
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
        documentIzinMembangunInstalasi: [...documents].filter((it) =>
          this.documentConfigTypes.documentIzinMembangunInstalasi.includes(it.type),
        ),
        documentHasilSurvey: [...documents].filter((it) =>
          this.documentConfigTypes.documentHasilSurvey.includes(it.type),
        ),
        documentTeknis: [...documents].filter((it) =>
          this.documentConfigTypes.documentTeknis.includes(it.type),
        ),
        documentHasilKajian: [...documents].filter((it) =>
          this.documentConfigTypes.documentHasilKajian.includes(it.type),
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
      documentIzinMembangunInstalasi,
      documentHasilSurvey,
      documentTeknis,
      documentHasilKajian,
      documentDataPendukung,
      vessel,
      ...rest
    } = this.form.value;

    const customPayload: PembangunanInstalasiPerairan = {
      ...rest,
      auditors: [...auditors].map((it) => ({
        fkAuditorId: it.id,
      })),
      documents: [
        ...documentSuratPernyataan,
        ...documentPersyaratan,
        ...documentIzinMembangunInstalasi,
        ...documentHasilSurvey,
        ...documentTeknis,
        ...documentHasilKajian,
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
        this.router.navigateByUrl('/layanan/pba/membangun-bangunan-instalasi-perairan');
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
      documentSuratPernyataan: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentSuratPernyataan,
        this.documentConfigTypes.documentSuratPernyataan,
      ),
      documentPersyaratan: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentPersyaratan,
        this.documentConfigTypes.documentPersyaratan,
      ),
      documentIzinMembangunInstalasi: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentIzinMembangunInstalasi,
        this.documentConfigTypes.documentIzinMembangunInstalasi,
      ),
      documentHasilSurvey: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentHasilSurvey,
        this.documentConfigTypes.documentHasilSurvey,
      ),
      documentTeknis: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentTeknis,
        this.documentConfigTypes.documentTeknis,
      ),
      documentHasilKajian: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentHasilKajian,
        this.documentConfigTypes.documentHasilKajian,
      ),
      documentDataPendukung: getPembangunanInstalasiPerairanDocumentConfigurations(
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
    config: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>,
    key: string,
  ): void {
    documentUpload<PembangunanInstalasiPerairanDocument, PembangunanInstalasiPerairanDocumentType>(
      this.form,
      document,
      config,
      undefined,
      key,
    );
  }

  onDocumentUploadRemove(upload: Upload, key: string): void {
    documentUploadRemove<PembangunanInstalasiPerairanDocument>(this.form, upload, key);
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
