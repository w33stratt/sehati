import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { SalvageDocument } from '@app/core/models/gen/salvageDocument';
import { SalvageDocumentType } from '@app/core/models/gen/salvageDocumentType';
import { Company } from '@app/core/models/gen/company';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { Tersus } from '@app/core/models/gen/tersus';
import { AuthService } from '@app/core/services/auth.service';
import { CompanyService } from '@app/core/services/sehati/company.service';
import { SharedService } from '@app/core/services/shared.service';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Observable, ReplaySubject, Subject, filter, map, takeUntil } from 'rxjs';
import {
  getSalvageDocumentConfigurations,
  getSalvageDokumenKapalKerjaTypes,
  getSalvageDokumenPersyaratanTypes,
  getSalvageDokumenRencanaKerjaTypes,
} from '@app/modules/layanan/configs/kplp/salvage-document.config';
import { Salvage } from '@app/core/models/gen/salvage';
import { SalvageService } from '@app/core/services/sehati/salvage.service';
import { Vessel } from '@app/core/models/gen/vessel';
import { documentValidator } from '@app/core/validators/document.validator';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { VesselService } from '@app/core/services/sehati/vessel.service';
import { DjplVessel } from '@app/core/models/gen/djplVessel';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

interface IDataDocument {
  documentKapalKerja: SalvageDocument[];
  documentPersyaratan: SalvageDocument[];
  documentRencanaKerja: SalvageDocument[];
}

interface IDataDocumentConfig {
  documentKapalKerja: DocumentUploadConfiguration<SalvageDocumentType>[];
  documentPersyaratan: DocumentUploadConfiguration<SalvageDocumentType>[];
  documentRencanaKerja: DocumentUploadConfiguration<SalvageDocumentType>[];
}

interface IDataDocumentType {
  documentKapalKerja: SalvageDocumentType[];
  documentPersyaratan: SalvageDocumentType[];
  documentRencanaKerja: SalvageDocumentType[];
}

@Component({
  selector: 'app-salvage-form',
  templateUrl: './salvage-form.component.html',
  styleUrl: './salvage-form.component.less',
})
export class SalvageFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  salvageForm: FormGroup;
  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;
  isTokenVisible: boolean = false;
  isCategoryChangeEvent = false;
  istTersusDropdown: boolean = true;

  documentConfigs: IDataDocumentConfig = {
    documentKapalKerja: [],
    documentPersyaratan: [],
    documentRencanaKerja: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentKapalKerja: [...getSalvageDokumenKapalKerjaTypes()],
    documentPersyaratan: [...getSalvageDokumenPersyaratanTypes()],
    documentRencanaKerja: [...getSalvageDokumenRencanaKerjaTypes()],
  };

  companyId$: Observable<string>;
  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];
  selectedVessel: Vessel;

  updateMock$: Subject<Tersus> = new Subject();

  // VIEW PROPERITES
  salvage: Salvage;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private companyService: CompanyService,
    private salvageService: SalvageService,
    private authService: AuthService,
    private sharedService: SharedService,
  ) {
    this.salvageForm = this.createSalvageForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle(
      'Form Sertifikat Standar Kegiatan Salvage dan atau Pekerjaan Bawah Air',
    );

    this.setupCompanyIdListener();

    let salvageId = parseInt(this.route.snapshot.params['permitId']);
    if (salvageId) {
      this.fetchDetailSalvage(salvageId);
    } else {
      this.setupdocumentConfigs({
        documentKapalKerja: [],
        documentPersyaratan: [],
        documentRencanaKerja: [],
      });
    }
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.salvageForm.controls;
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
      documentKapalKerja: [[], []],
      documentPersyaratan: [
        [],
        [
          documentValidator<SalvageDocumentType>([
            SalvageDocumentType.CopyKontrakKerja,
            SalvageDocumentType.ScanNPWP,
            SalvageDocumentType.CopySuratIzin,
            SalvageDocumentType.FCSertifikat,
            SalvageDocumentType.SuratKuasa,
            SalvageDocumentType.IzinUsahaPokok,
          ]),
        ],
      ],
      documentRencanaKerja: [
        [],
        [
          documentValidator<SalvageDocumentType>([
            SalvageDocumentType.JadwalKerja,
            SalvageDocumentType.MetodeKerja,
            SalvageDocumentType.TenagaKerja,
            SalvageDocumentType.PeralatanKerja,
            SalvageDocumentType.PetaWilayah,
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
        let company = this.companies.find((e) => e?.id === companyId);
        if (!company) return;

        this.selectedCompany = company;
        form.get('fkOwnerId').patchValue(company.id as any);
      });

    return form;
  }

  fetchDetailSalvage(id: number): void {
    this.salvageService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
      this.companies = [entity.company];

      const { auditors, documents, vessels, ...rest } = entity;
      const dataDocument = {
        documentKapalKerja: [...documents].filter((it) =>
          this.documentConfigTypes.documentKapalKerja.includes(it.type),
        ),
        documentPersyaratan: [...documents].filter((it) =>
          this.documentConfigTypes.documentPersyaratan.includes(it.type),
        ),
        documentRencanaKerja: [...documents].filter((it) =>
          this.documentConfigTypes.documentRencanaKerja.includes(it.type),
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

      this.salvageForm.patchValue({
        ...rest,
        ...dataDocument,
        vessel,
        auditors: [...auditors].map((it) => ({ ...it.auditor })),
      });

      this.salvage = entity;
      this.setupdocumentConfigs(dataDocument);
    });
  }

  onSubmit(): void {
    validateAllFormFields(this.salvageForm);
    if (this.salvageForm.invalid) return;

    this.isSubmitting = true;
    const {
      auditors,
      documentKapalKerja,
      documentPersyaratan,
      documentRencanaKerja,
      vessel,
      ...rest
    } = this.salvageForm.value;

    const customPayload: Salvage = {
      ...rest,
      auditors: [...auditors].map((it) => ({
        fkAuditorId: it.id,
      })),
      documents: [...documentKapalKerja, ...documentPersyaratan, ...documentRencanaKerja],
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

    this.salvageService.createOrUpdateAsync(customPayload).subscribe({
      next: (result) => {
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.salvageForm.get('id').patchValue(result);
        this.isSubmitting = false;
        this.router.navigateByUrl('/layanan/pba/salvage');
      },
      error: (error) => {
        let message = error.error?.detail || 'Penyimpanan gagal.';
        this.notification.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  onGetDataAuditors(data: any): void {
    this.salvageForm.patchValue({ auditors: data });
  }

  setupdocumentConfigs(documentData: IDataDocument): void {
    this.documentConfigs = {
      documentKapalKerja: getSalvageDocumentConfigurations(
        this.salvageService,
        documentData.documentKapalKerja,
        this.documentConfigTypes.documentKapalKerja,
      ),
      documentPersyaratan: getSalvageDocumentConfigurations(
        this.salvageService,
        documentData.documentPersyaratan,
        this.documentConfigTypes.documentPersyaratan,
      ),
      documentRencanaKerja: getSalvageDocumentConfigurations(
        this.salvageService,
        documentData.documentRencanaKerja,
        this.documentConfigTypes.documentRencanaKerja,
      ),
    };
  }

  setupDocummentTypeSalvage(): SalvageDocumentType[] {
    let documentTypes: SalvageDocumentType[] = [];
    documentTypes = [
      SalvageDocumentType.CopyAktaKapal,
      SalvageDocumentType.CopyKontrakKerja,
      SalvageDocumentType.CopySuratIzin,
      SalvageDocumentType.DeletionCertificate,
      SalvageDocumentType.FCSertifikat,
      SalvageDocumentType.JadwalKerja,
      // SalvageDocumentType.Lainnya,
      SalvageDocumentType.MetodeKerja,
      SalvageDocumentType.PPKA,
      SalvageDocumentType.PeralatanKerja,
      SalvageDocumentType.PetaWilayah,
      SalvageDocumentType.RPK,
      SalvageDocumentType.ScanNPWP,
      SalvageDocumentType.SuratKuasa,
      SalvageDocumentType.SuratPermohonan,
      SalvageDocumentType.TenagaKerja,
    ];

    return documentTypes;
  }

  fetchCompany(id: string): void {
    this.companyService.getAsync(id, { queryType: 'full' }).subscribe((company) => {
      this.selectedCompany = company;
      this.salvageForm.get('fkCompanyId').patchValue(company.id);
      this.salvageForm.get('fkOwnerId').patchValue(company.id);
    });
  }

  onCompanyRepresentativesChange(companyRepresentatives: string[]): void {
    this.salvageForm.get('companyRepresentatives').patchValue(companyRepresentatives);
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<SalvageDocumentType>,
    key: string,
  ): void {
    documentUpload<SalvageDocument, SalvageDocumentType>(
      this.salvageForm,
      document,
      config,
      undefined,
      key,
    );
  }

  onDocumentUploadRemove(upload: Upload, key: string): void {
    documentUploadRemove<SalvageDocument>(this.salvageForm, upload, key);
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
