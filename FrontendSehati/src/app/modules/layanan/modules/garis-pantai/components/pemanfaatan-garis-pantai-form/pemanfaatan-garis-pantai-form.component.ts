import {
  Component,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Company } from '@app/core/models/gen/company';
import { Dock } from '@app/core/models/gen/dock';
import { Port } from '@app/core/models/gen/port';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { Query } from '@app/core/models/query';
import { AuthService } from '@app/core/services/auth.service';
import { CompanyService } from '@app/core/services/sehati/company.service';
import { PortService } from '@app/core/services/sehati/port.service';
import { SharedService } from '@app/core/services/shared.service';
import {
  debounceTime,
  filter,
  forkJoin,
  map,
  ReplaySubject,
  Subject,
  takeUntil,
} from 'rxjs';
import { RegionService } from '@app/core/services/sehati/region.service';
import { Region } from '@app/core/models/gen/region';
import { SatuanKerja } from '@app/core/models/gen/satuanKerja';
import { SatuanKerjaService } from '@app/core/services/sehati/satuanKerja.service';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { getPemanfaatanGarisPantaiConfigurations } from '@app/modules/layanan/configs/pemanfaatan-garis-pantai/pemanfaatan-garis-pantai.config';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { documentValidator } from '@app/core/validators/document.validator';
import { Location } from '@angular/common';
import { PemanfaatanGarisPantaiService } from '@app/core/services/sehati/pemanfaatanGarisPantai.service';
import { PemanfaatanGarisPantaiDocumentType } from '@app/core/models/gen/pemanfaatanGarisPantaiDocumentType';
import { PemanfaatanGarisPantaiCategories } from '@app/core/models/gen/pemanfaatanGarisPantaiCategories';
import { ActivatedRoute, Router } from '@angular/router';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { PemanfaatanGarisPantai } from '@app/core/models/gen/pemanfaatanGarisPantai';
import { validateAllFormFields } from '@app/core/helpers/form';
import { PemanfaatanGarisPantaiDock } from '@app/core/models/gen/pemanfaatanGarisPantaiDock';
import { LayananType } from '@app/core/models/gen/layananType';
import { Upload } from '@app/core/models/gen/upload';
import { PemanfaatanGarisPantaiDocument } from '@app/core/models/gen/pemanfaatanGarisPantaiDocument';
import { documentUpload, documentUploadRemove } from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { v4 as uuidv4 } from 'uuid';

const DEBOUNCE_TIME = 300;

@Component({
  selector: 'app-pemanfaatan-garis-pantai-form',
  templateUrl: './pemanfaatan-garis-pantai-form.component.html',
  styleUrls: ['./pemanfaatan-garis-pantai-form.component.less'],
})
export class PemanfaatanGarisPantaiFormComponent
  implements OnInit, OnDestroy, OnChanges {
  destroyed$: Subject<void> = new Subject();

  isSubmitting: boolean = false;

  pemanfaatanGarisPantaiForm: FormGroup;
  PemanfaatanGarisPantaiDocumentType = PemanfaatanGarisPantaiDocumentType;

  uploadConfigurations: DocumentUploadConfiguration<any>[] = [];

  categories = [
    {
      label: 'TPK',
      value: PemanfaatanGarisPantaiCategories.Tpk,
    },
    {
      label: 'Non TPK',
      value: PemanfaatanGarisPantaiCategories.NonTpk,
    },
  ];

  commonDocuments: number[] = [
    PemanfaatanGarisPantaiDocumentType.SuratPermohonanPenyelenggaraPelabuhan,
    PemanfaatanGarisPantaiDocumentType.DataAdministrasiBadanUsaha,
    PemanfaatanGarisPantaiDocumentType.AktaPendirianPerusahaan,
    PemanfaatanGarisPantaiDocumentType.IzinUsahaPokok,
    PemanfaatanGarisPantaiDocumentType.GambarTataLetakFasilitas,
    PemanfaatanGarisPantaiDocumentType.DokumenLingkunganHidup,
    PemanfaatanGarisPantaiDocumentType.RekomendasiKeselamatanPelayaran,
  ];

  tpkDocuments: number[] = [PemanfaatanGarisPantaiDocumentType.PenetapanTPK];

  nonTpkDocuments: number[] = [
    PemanfaatanGarisPantaiDocumentType.DokumenProyekMemanfaatkanGarisPantai,
    PemanfaatanGarisPantaiDocumentType.IzinPersetujuanBangunanGedung,
  ];

  constructor(
    private portService: PortService,
    private route: ActivatedRoute,
    private router: Router,
    private sharedService: SharedService,
    private authService: AuthService,
    private location: Location,
    private formBuilder: FormBuilder,
    private notificationService: NzNotificationService,
    private regionService: RegionService,
    private satuanKerjaService: SatuanKerjaService,
    private permitService: PemanfaatanGarisPantaiService,
    private companyService: CompanyService
  ) {
    this.pemanfaatanGarisPantaiForm = this.createPemanfaatanGarisPantaiForm(
      this.formBuilder
    );
  }

  get f() {
    return this.pemanfaatanGarisPantaiForm.controls;
  }

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  portSearch$: ReplaySubject<string> = new ReplaySubject(1);
  ports: Port[] = [];

  regionSearch$: ReplaySubject<string> = new ReplaySubject(1);
  regions: Region[] = [];

  portAuthoritySearch$: ReplaySubject<string> = new ReplaySubject(1);
  portAuthorities: SatuanKerja[] = [];

  SehatiRole = SehatiRole;

  async ngOnInit() {
    this.sharedService.setTitle('Form Pemanfaatan Garis Pantai');

    let id = parseInt(this.route.snapshot.params['id']);

    if (id) {
      let entity$ = this.permitService.getAsync(id, { queryType: 'full' });

      entity$.subscribe(async (entity) => {
        // get all dropdown options
        await this.populateAllDropdownOptions(entity);

        this.companies = [entity.company];
        this.pemanfaatanGarisPantaiForm.patchValue(entity);
        this.setupUploadConfigurations(entity.documents);

        // trigger category change
        this.onCategoryChange();

        this.serializeDockCustomProperty(
          entity,
          this.pemanfaatanGarisPantaiForm
        );
      });
    }

    this.setupCompanyIdListener();
    this.setupCompanySearch();
    this.setupPortSearch();
    this.setupRegionSearch();
    this.setupPortAuthoritySearch();
    this.setupDock();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  ngOnChanges(changes: SimpleChanges): void {
  }

  async populateAllDropdownOptions(
    entity: PemanfaatanGarisPantai
  ): Promise<void> {
    // TODO: ALSO CONSIDER INCLUDING DEPENDENCIES ON GET ENTITY TO REDUCE REQUESTS
    const portsPromise = this.portService.getAllAsync({
      queryType: 'region',
      keywords: entity.port?.name,
    });
    const portAuthoritiesPromise = this.satuanKerjaService.getAllAsync({
      queryType: 'region',
      keywords: entity.portAuthority?.name,
    });
    const regionsPromise = this.regionService.getAllAsync({
      types: [4],
      complete: true,
      queryType: 'complete',
      keywords: entity.projectRegion?.name,
    });

    forkJoin([portsPromise, portAuthoritiesPromise, regionsPromise]).subscribe(
      ([ports, portAuthorities, regions]) => {
        this.ports = ports;
        this.portAuthorities = portAuthorities;
        this.regions = regions;
      }
    );
  }

  getDocumentByCategory() {
    if (!this.pemanfaatanGarisPantaiForm) return this.commonDocuments;
    const category = this.f.category.value;
    return [
      ...this.commonDocuments,
      ...(category === PemanfaatanGarisPantaiCategories.Tpk
        ? this.tpkDocuments
        : this.nonTpkDocuments),
    ];
  }

  onCategoryChange(): void {
    const docs = this.getDocumentByCategory();

    this.uploadConfigurations = getPemanfaatanGarisPantaiConfigurations(
      this.permitService,
      this.pemanfaatanGarisPantaiForm.get('documents').value,
      docs
    );

    this.f.documents.setValidators([
      documentValidator<any>(
        docs.filter(
          (dType) =>
            dType !==
            PemanfaatanGarisPantaiDocumentType.IzinPersetujuanBangunanGedung
        )
      ),
    ]);
    this.f.documents.updateValueAndValidity();
  }

  setupUploadConfigurations(documents: any[]): void {
    this.uploadConfigurations = getPemanfaatanGarisPantaiConfigurations(
      this.permitService,
      documents,
      this.commonDocuments
    );
  }

  createPemanfaatanGarisPantaiForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      category: [null, [Validators.required]],
      fkCompanyId: [null, [Validators.required]],
      companyRepresentatives: [[], [ArrayValidators.minLength(1)]],
      businessType: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      fkPortId: [null, [Validators.required]],
      projectAddress: [null, [Validators.required]],
      fkProjectRegionId: [null, [Validators.required]],
      fkPortAuthority: [null, [Validators.required]],
      personInCharge: [null, [Validators.required]],
      docks: [[], [ArrayValidators.minLength(1)]],
      tempDocks: [[], [ArrayValidators.minLength(1)]],

      documents: [[], [documentValidator<any>(this.getDocumentByCategory())]],
    });

    // listen to category changes
    form
      .get('category')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe(() => {
        this.onCategoryChange();
      });

    form
      .get('fkCompanyId')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((companyId) => {
        let company = this.companies.find((e) => e.id === companyId);
        if (!company) {
          this.selectedCompany = null;
          form.get('fkOwnerId').patchValue(null);
        } else {
          this.selectedCompany = company;
          form.get('fkOwnerId').patchValue(company.id as any);
        }
      });

    return form;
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
        this.pemanfaatanGarisPantaiForm
          .get('fkCompanyId')
          .patchValue(company.id);
      });
  }

  onSearchCompany(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.companySearch$.next(keywords);
  }

  setupPortSearch(): void {
    this.portSearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        let query: Query = { isActive: true, queryType: 'region' };
        if (keywords) query.keywords = keywords;

        this.portService.getAllAsync(query).subscribe((ports) => {
          this.ports = ports;
        });
      });
  }

  onSearchPort(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.portSearch$.next(keywords);
  }

  onDocksChange(docks: Dock[]): void {
    this.pemanfaatanGarisPantaiForm.get('tempDocks').patchValue(docks);
  }

  onSearchRegion(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.regionSearch$.next(keywords);
  }

  setupRegionSearch(): void {
    this.regionSearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        let query: Query = {
          types: [4],
          complete: true,
          queryType: 'complete',
        };
        if (keywords) query.keywords = keywords;

        this.regionService.getAllAsync(query).subscribe((regions) => {
          this.regions = regions;
        });
      });
  }

  setupDock(): void {
    // Transform docks to pemanfaatan garis pantai docks
    this.pemanfaatanGarisPantaiForm
      .get('tempDocks')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((docks: Dock[]) => {
        let pemanfaatanGarisPantaiDocks: PemanfaatanGarisPantaiDock[] =
          docks.map((e) => {
            return {
              dock: e,
              fkDockId: e.id,
              fkEntityId: this.pemanfaatanGarisPantaiForm.get('id').value,
            };
          });

        this.pemanfaatanGarisPantaiForm
          .get('docks')
          .patchValue(pemanfaatanGarisPantaiDocks as any);
      });

    // Disable custom properties to prevent sending to server
    this.pemanfaatanGarisPantaiForm.get('tempDocks').disable();
  }

  serializeDockCustomProperty(
    pemanfaatanGarisPantai: PemanfaatanGarisPantai,
    form: FormGroup
  ): void {
    pemanfaatanGarisPantai.docks &&
      form.get('tempDocks').setValue(
        pemanfaatanGarisPantai.docks.map((e) => e.dock),
        { emitEvent: false }
      );
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<any>
  ): void {
    const id = this.f.id.value;

    documentUpload<PemanfaatanGarisPantaiDocument, PemanfaatanGarisPantaiDocumentType>(
      this.pemanfaatanGarisPantaiForm,
      document,
      config,
      id ?? 0,
    );
  }

  onCompanyRepresentativesChange(companyRepresentatives: string[]): void {
    this.pemanfaatanGarisPantaiForm
      .get('companyRepresentatives')
      .patchValue(companyRepresentatives);
  }

  onSearchPortAuthority(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.portAuthoritySearch$.next(keywords);
  }

  setupPortAuthoritySearch(): void {
    this.portAuthoritySearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.satuanKerjaService
          .getAllAsync({
            category: 'port-authority',
            isActive: true,
            keywords: keywords,
          })
          .subscribe((portAuthorities) => {
            this.portAuthorities = portAuthorities;
          });
      });
  }

  back(): void {
    // check if back location is current location
    if (this.location.path() === '/layanan/garis-pantai/pemanfaatan/create') {
      this.router.navigateByUrl('/layanan/garis-pantai/pemanfaatan');
      return;
    }

    this.location.back();
  }

  onSubmit(): void {
    if (!this.pemanfaatanGarisPantaiForm.valid) {
      validateAllFormFields(this.pemanfaatanGarisPantaiForm);

      return;
    }

    this.isSubmitting = true;
    const { ...rest } = this.pemanfaatanGarisPantaiForm.value;

    this.permitService
      .createOrUpdateAsync(this.pemanfaatanGarisPantaiForm.value)
      .subscribe({
        next: (result) => {
          this.notificationService.success(null, 'Penyimpanan berhasil.');
          this.pemanfaatanGarisPantaiForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/layanan/garis-pantai/pemanfaatan');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notificationService.error(null, message);
          this.isSubmitting = false;
        },
      });
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<PemanfaatanGarisPantaiDocument>(
      this.pemanfaatanGarisPantaiForm,
      upload
    );
  }

  onDocumentAdd(
    config: DocumentUploadConfiguration<PemanfaatanGarisPantaiDocumentType>
  ): void {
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
    config: DocumentUploadConfiguration<PemanfaatanGarisPantaiDocumentType>
  ): void {
    if (config.data) {
      let pemanfaatanGarisPantaiDocumentControl =
        this.pemanfaatanGarisPantaiForm.get('documents');
      let pemanfaatanGarisPantaiDocuments: PemanfaatanGarisPantaiDocument[] =
        pemanfaatanGarisPantaiDocumentControl.value;
      pemanfaatanGarisPantaiDocumentControl.patchValue([
        ...pemanfaatanGarisPantaiDocuments.filter(
          (e) => e.fkUploadId !== config.data.fkUploadId
        ),
      ]);
    }

    let index = this.uploadConfigurations.findIndex((e) => e.id === config.id);
    this.uploadConfigurations.splice(index, 1);
  }
}
