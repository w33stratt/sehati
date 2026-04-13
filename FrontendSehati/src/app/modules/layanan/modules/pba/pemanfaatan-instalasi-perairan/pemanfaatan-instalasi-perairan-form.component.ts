import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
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
import { PemanfaatanInstalasiPerairanDocumentType } from '@app/core/models/gen/pemanfaatanInstalasiPerairanDocumentType';
import { PemanfaatanInstalasiPerairanDocument } from '@app/core/models/gen/pemanfaatanInstalasiPerairanDocument';
import { PemanfaatanInstalasiPerairan } from '@app/core/models/gen/pemanfaatanInstalasiPerairan';
import {
  getPemanfaatanInstalasiPerairanDataDukungTypes,
  getPemanfaatanInstalasiPerairanDocumentConfigurations,
  getPemanfaatanInstalasiPerairanDokumenPersyaratanTypes,
  getPemanfaatanInstalasiPerairanDokumenRekomendasiTypes,
  getPemanfaatanInstalasiPerairanDokumenTeknisTypes,
} from '@app/modules/layanan/configs/kplp/pemanfaatan-instalasi-perairan-document.config';
import { PemanfaatanInstalasiPerairanService } from '@app/core/services/sehati/pemanfaatanInstalasiPerairan.service';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { DjplVessel } from '@app/core/models/gen/djplVessel';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

interface IDataDocument {
  documentPersyaratan: PemanfaatanInstalasiPerairanDocument[];
  documentTeknis: PemanfaatanInstalasiPerairanDocument[];
  documentRekomendasi: PemanfaatanInstalasiPerairanDocument[];
  documentDataPendukung: PemanfaatanInstalasiPerairanDocument[];
}

interface IDataDocumentConfig {
  documentPersyaratan: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>[];
  documentTeknis: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>[];
  documentRekomendasi: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>[];
  documentDataPendukung: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>[];
}

interface IDataDocumentType {
  documentPersyaratan: PemanfaatanInstalasiPerairanDocumentType[];
  documentTeknis: PemanfaatanInstalasiPerairanDocumentType[];
  documentRekomendasi: PemanfaatanInstalasiPerairanDocumentType[];
  documentDataPendukung: PemanfaatanInstalasiPerairanDocumentType[];
}

@Component({
  selector: 'app-pemanfaatan-instalasi-perairan-form',
  templateUrl: './pemanfaatan-instalasi-perairan-form.component.html',
  styleUrl: './pemanfaatan-instalasi-perairan-form.component.less',
})
export class PemanfaatanInstalasiPerairanFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  form: FormGroup;
  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;
  isTokenVisible: boolean = false;
  isCategoryChangeEvent = false;
  istTersusDropdown: boolean = true;

  documentConfigs: IDataDocumentConfig = {
    documentPersyaratan: [],
    documentTeknis: [],
    documentRekomendasi: [],
    documentDataPendukung: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentPersyaratan: [...getPemanfaatanInstalasiPerairanDokumenPersyaratanTypes()],
    documentTeknis: [...getPemanfaatanInstalasiPerairanDokumenTeknisTypes()],
    documentRekomendasi: [...getPemanfaatanInstalasiPerairanDokumenRekomendasiTypes()],
    documentDataPendukung: [...getPemanfaatanInstalasiPerairanDataDukungTypes()],
  };

  companyId$: Observable<string>;
  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];
  selectedVessel: Vessel;

  updateMock$: Subject<Tersus> = new Subject();

  // VIEW PROPERITES
  detailData: PemanfaatanInstalasiPerairan;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private companyService: CompanyService,
    private permitService: PemanfaatanInstalasiPerairanService,
    private authService: AuthService,
    private sharedService: SharedService,
  ) {
    this.form = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle(
      'Form Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan atau Instalasi',
    );

    this.setupCompanyIdListener();

    let permitId = parseInt(this.route.snapshot.params['permitId']);
    if (permitId) {
      this.fetchDetail(permitId);
    } else {
      this.setupdocumentConfigs({
        documentPersyaratan: [],
        documentTeknis: [],
        documentRekomendasi: [],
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

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      auditors: [[], [Validators.required, ArrayValidators.minLength(1)]],
      businessType: [null, [Validators.required]],
      documentPersyaratan: [
        [],
        [
          documentValidator<PemanfaatanInstalasiPerairanDocumentType>([
            PemanfaatanInstalasiPerairanDocumentType.SuratPermohonan,
            PemanfaatanInstalasiPerairanDocumentType.SuratPenunjukan,
            PemanfaatanInstalasiPerairanDocumentType.CopySuratIzinMembangunPipaKabel,
            PemanfaatanInstalasiPerairanDocumentType.IzinUsahaPokok,
          ]),
        ],
      ],
      documentTeknis: [
        [],
        [
          documentValidator<PemanfaatanInstalasiPerairanDocumentType>([
            PemanfaatanInstalasiPerairanDocumentType.UjiKelayakanPipaKabel,
            PemanfaatanInstalasiPerairanDocumentType.SuratRiskAssessment,
          ]),
        ],
      ],
      documentRekomendasi: [[], []],
      documentDataPendukung: [
        [],
        [
          documentValidator<PemanfaatanInstalasiPerairanDocumentType>([
            PemanfaatanInstalasiPerairanDocumentType.BaKoordinasiPembokaran,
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
        documentPersyaratan: [...documents].filter((it) =>
          this.documentConfigTypes.documentPersyaratan.includes(it.type),
        ),
        documentTeknis: [...documents].filter((it) =>
          this.documentConfigTypes.documentTeknis.includes(it.type),
        ),
        documentRekomendasi: [...documents].filter((it) =>
          this.documentConfigTypes.documentRekomendasi.includes(it.type),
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
      documentPersyaratan,
      documentTeknis,
      documentRekomendasi,
      documentDataPendukung,
      vessel,
      ...rest
    } = this.form.value;

    const customPayload: PemanfaatanInstalasiPerairan = {
      ...rest,
      auditors: [...auditors].map((it) => ({
        fkAuditorId: it.id,
      })),
      documents: [
        ...documentPersyaratan,
        ...documentTeknis,
        ...documentRekomendasi,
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
        this.router.navigateByUrl('/layanan/pba/pemanfaatan-instalasi-perairan');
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
      documentPersyaratan: getPemanfaatanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentPersyaratan,
        this.documentConfigTypes.documentPersyaratan,
      ),
      documentTeknis: getPemanfaatanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentTeknis,
        this.documentConfigTypes.documentTeknis,
      ),
      documentRekomendasi: getPemanfaatanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentRekomendasi,
        this.documentConfigTypes.documentRekomendasi,
      ),
      documentDataPendukung: getPemanfaatanInstalasiPerairanDocumentConfigurations(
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
    config: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>,
    key: string,
  ): void {
    documentUpload<PemanfaatanInstalasiPerairanDocument, PemanfaatanInstalasiPerairanDocumentType>(
      this.form,
      document,
      config,
      undefined,
      key,
    );
  }

  onDocumentUploadRemove(upload: Upload, key: string): void {
    documentUploadRemove<PemanfaatanInstalasiPerairanDocument>(this.form, upload, key);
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
