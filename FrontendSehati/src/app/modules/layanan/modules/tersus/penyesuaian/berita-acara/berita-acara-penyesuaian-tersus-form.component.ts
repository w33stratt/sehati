import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPenyesuaianTersusDocument } from "@app/core/models/gen/beritaAcaraPenyesuaianTersusDocument";
import { BeritaAcaraPenyesuaianTersusDocumentType } from "@app/core/models/gen/beritaAcaraPenyesuaianTersusDocumentType";
import { Company } from "@app/core/models/gen/company";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { LayananType } from "@app/core/models/gen/layananType";
import { PenyesuaianTersusCategory } from "@app/core/models/gen/penyesuaianTersusCategory";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Tersus } from "@app/core/models/gen/tersus";
import { TersusDock } from "@app/core/models/gen/tersusDock";
import { TersusDocumentType } from "@app/core/models/gen/tersusDocumentType";
import { TersusEnabledProperty } from "@app/core/models/gen/tersusEnabledProperty";
import { TersusKbli } from "@app/core/models/gen/tersusKbli";
import { Tuks } from "@app/core/models/gen/tuks";
import { Upload } from "@app/core/models/gen/upload";
import { AuthService } from "@app/core/services/auth.service";
import { BeritaAcaraPenyesuaianTersusService } from "@app/core/services/sehati/beritaAcaraPenyesuaianTersus.service";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { TersusService } from "@app/core/services/sehati/tersus.service";
import { TuksService } from "@app/core/services/sehati/tuks.service";
import { SharedService } from "@app/core/services/shared.service";
import { ArrayValidators } from "@app/core/validators/array.validators";
import { requiredIfValidator } from "@app/core/validators/required-if.validator";
import { getAllBeritaAcaraPenyesuaianTersusDocumentTypesForCompany, getBeritaAcaraPenyesuaianTersusDocumentConfigurations } from "@app/modules/layanan/configs/tersus/berita-acara-penyesuaian-tersus-document.config";
import { getAllTersusDocumentTypesForPenyesuaian } from "@app/modules/layanan/configs/tersus/tersus-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Observable, ReplaySubject, Subject, debounceTime, distinctUntilChanged, filter, forkJoin, map, pairwise, startWith, takeUntil } from "rxjs";
import { EnableTersusPropertyForCompany, EnableTersusPropertyForDocumentOnly, createTersusFormWithRelation } from "../../components/tersus-form";

@Component({
  selector: 'app-berita-acara-penyesuaian-tersus-form',
  templateUrl: './berita-acara-penyesuaian-tersus-form.component.html',
  styleUrl: './berita-acara-penyesuaian-tersus-form.component.less'
})
export class BeritaAcaraPenyesuaianTersusFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  sourceTersusListenerDestroyed$: Subject<void> = new Subject<void>();
  sourceTuksListenerDestroyed$: Subject<void> = new Subject<void>();

  baForm: FormGroup;
  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;

  uploadConfigurations: DocumentUploadConfiguration<BeritaAcaraPenyesuaianTersusDocumentType>[] = [];

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  tersus: Tersus;
  sourceTersus: Tersus;
  feasibleTersuses: Tersus[] = [];

  sourceTuks: Tuks;
  feasibleTukses: Tuks[] = [];

  tersusEnabledProperty: number = EnableTersusPropertyForDocumentOnly;
  tersusDocumentTypes: TersusDocumentType[] = [];
  updateTersus$: ReplaySubject<Tersus> = new ReplaySubject(1);

  PenyesuaianTersusCategory = PenyesuaianTersusCategory;
  SehatiRole = SehatiRole;

  hasSourceTersus = PenyesuaianTersusCategory.PenambahanBidangUsaha
    | PenyesuaianTersusCategory.PenyusutanFasilitas
    | PenyesuaianTersusCategory.PerubahanPengawasUpt
    | PenyesuaianTersusCategory.PerubahanNama
    | PenyesuaianTersusCategory.MemilikiLegalitasSebelumBerlakunyaPm12
    | PenyesuaianTersusCategory.PemindahanAset
    | PenyesuaianTersusCategory.Penyesuaian;

  fullTersusFlag = PenyesuaianTersusCategory.MemilikiLegalitasSebelumBerlakunyaPm12
    | PenyesuaianTersusCategory.GarisPantaiMenjadiTersus;    

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private companyService: CompanyService,
    private baService: BeritaAcaraPenyesuaianTersusService,
    private authService: AuthService,
    private sharedService: SharedService,
    private tersusService: TersusService,
    private tuksService: TuksService,
  ) {
    this.baForm = this.createBeritaAcaraForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Berita Acara Penyesuaian Pengoperasian Tersus');

    let baId = parseInt(this.route.snapshot.params['baId']);
    if (baId) {
      let beritaAcara$ = this.baService.getAsync(baId, { queryType: 'full' })
      forkJoin([this.fetchAllFeasibleTersus$(), this.fetchAllFeasibleTuks$(), beritaAcara$])
        .subscribe(([feasibleTersuses, feasibleTukses, entity]) => {
          this.feasibleTersuses = feasibleTersuses;
          this.feasibleTukses = feasibleTukses;
          
          this.companies = [entity.company];
          this.tersus = entity.tersus;

          this.baForm.patchValue(entity, { emitEvent: false });
          this.baForm.get('fkCompanyId').patchValue(entity.fkCompanyId);
          this.baForm.get('categories').patchValue(this.getEnabledCategories(entity.category));

          if (entity.fkSourceTersusId) {
            if (entity.pemindahanAsetToken)
              this.fetchTersusByToken(entity.pemindahanAsetToken);
            else
              this.fetchSourceTersus(entity.fkSourceTersusId);
          }

          this.setupSourceTersusListener(entity.fkSourceTersusId);
          this.setupSourceTuksListener(entity.fkSourceTuksId);
          this.onCategorySelectedChange(entity.category);
          this.updateTersus$.next(this.tersus);
        });
    } else {
      this.setupSourceTersusListener(null);
      this.setupSourceTuksListener(null);
      this.setupUploadConfigurations([], PenyesuaianTersusCategory.None);
      this.fetchAllFeasibleTersus();
      this.fetchAllFeasibleTuks();
      this.setupCompanyIdListener();
    }

    this.setupCompanySearch();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
    this.sourceTersusListenerDestroyed$.next();
    this.sourceTersusListenerDestroyed$.complete();
    this.sourceTuksListenerDestroyed$.next();
    this.sourceTuksListenerDestroyed$.complete();
  }

  get f() { return this.baForm.controls; }
  get tersusForm() { return this.baForm.get('tersus') as FormGroup; }

  createBeritaAcaraForm(formBuilder: FormBuilder): FormGroup {
    let tersusForm = createTersusFormWithRelation(formBuilder);

    let form = formBuilder.group({
      id: [0, [Validators.required]],
      auditPlanDate: [null, [Validators.required]],
      category: [0, [Validators.required]],
      companyRepresentatives: [[], [ArrayValidators.minLength(1)]],
      tersus: tersusForm,
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      fkTersusId: [0, [Validators.required]],
      fkSourceTersusId: [null, []],
      fkSourceTuksId: [null, [requiredIfValidator(() => (form.get('category').value & PenyesuaianTersusCategory.TuksMenjadiTersus) !== 0)]],
      pemindahanAsetToken: [null, []],
      documents: [[], []],

      // CUSTOM PROPERTY
      categories: [[], []],
    });

    form.get('fkCompanyId').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(companyId => {
        let company = this.companies.find(e => e.id === companyId);
        if (!company) {
          this.selectedCompany = null;
          form.get('fkOwnerId').patchValue(null);
          tersusForm.get('fkCompanyId').patchValue(null);
          tersusForm.get('fkOwnerId').patchValue(null);
        } else {
          this.selectedCompany = company;
          form.get('fkOwnerId').patchValue(company.id as any);
          tersusForm.get('fkCompanyId').patchValue(company.id as any);
          tersusForm.get('fkOwnerId').patchValue(company.id as any);
        }
      });

    form.get('categories').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe((categories: number[]) => {
        let category = this.getCategory(categories);
        let existingCategory = form.get('category').value;
        if (category === existingCategory)
          return;
        this.onCategorySelectedChange(category);
      });

    form.get('pemindahanAsetToken').valueChanges
      .pipe(
        filter((token: string) => token && token.length === 32),
        distinctUntilChanged(),
        takeUntil(this.destroyed$)
      )
      .subscribe(token => {
        this.fetchTersusByToken(token);
      });

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.baForm);
    if (this.baForm.invalid)
      return;

    this.isSubmitting = true;

    let isTuksMenjadiTersus = (this.baForm.get('category').value & PenyesuaianTersusCategory.TuksMenjadiTersus) !== 0;
    let formValue = isTuksMenjadiTersus ? this.baForm.getRawValue() : this.baForm.value;

    this.baService.createOrUpdateAsync(formValue)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.baForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/layanan/tersus/penyesuaian/berita-acara');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  setupSourceTersusListener(sourceTersusId: number): void {
    this.baForm.get('fkSourceTersusId').valueChanges
      .pipe(startWith(sourceTersusId), pairwise(), takeUntil(this.sourceTersusListenerDestroyed$))
      .subscribe(([previousTersusId, tersusId]) => {
        let category = this.baForm.get('category').value;
        if (category & this.hasSourceTersus) {
          let updateTersus = previousTersusId !== tersusId;
          if (!tersusId)
            this.clearTersus();
          else if (updateTersus)
            this.fetchSourceTersus(tersusId, updateTersus);
        }
      });
  }

  setupSourceTuksListener(sourceTuksId: number): void {
    this.baForm.get('fkSourceTuksId').valueChanges
      .pipe(startWith(sourceTuksId), pairwise(), takeUntil(this.sourceTuksListenerDestroyed$))
      .subscribe(([previousTuksId, tuksId]) => {
        let category = this.baForm.get('category').value;
        if (category & PenyesuaianTersusCategory.TuksMenjadiTersus) {
          let updateTuks = previousTuksId !== tuksId;
          if (!tuksId) // Unselect tuks, clear tersus
            this.clearTersus();
          else if (updateTuks)
            this.fetchSourceTuks(tuksId, updateTuks);
        }
      })
  }

  setupUploadConfigurations(documents: BeritaAcaraPenyesuaianTersusDocument[], category: PenyesuaianTersusCategory): void {
    this.uploadConfigurations = getBeritaAcaraPenyesuaianTersusDocumentConfigurations(
      this.baService,
      documents,
      this.getBeritaAcaraDocumentTypes(category)
    );
  }

  setupCompanySearch(): void {
    this.companySearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(keywords => {
        this.companyService
          .getAllAsync({ queryType: 'full', keywords: keywords })
          .subscribe(companies => {
            this.companies = companies;
          });
      });
  }

  setupCompanyIdListener(): void {
    this.authService
      .getCurrentUser()
      .pipe(
        map(user => user.nib),
        filter(nib => !!nib),
        takeUntil(this.destroyed$)
      ).subscribe(nib => {
        this.fetchCompany(nib);
      });
  }

  fetchCompany(id: string): void {
    this.companyService
      .getAsync(id, { queryType: 'full' })
      .subscribe(company => {
        this.companies = [company];
        this.baForm.get('fkCompanyId').patchValue(company.id);
      });
  }

  fetchAllFeasibleTersus$(): Observable<Tersus[]> {
    return this.tersusService.getAllFeasibleAsync(LayananType.BaPenyesuaianTersus);
  }

  fetchAllFeasibleTersus(): void {
    this.fetchAllFeasibleTersus$()
      .subscribe((tersuses) => {
        this.feasibleTersuses = tersuses;
      });
  }

  fetchTersusByToken(token: string): void {
    this.tersusService
      .getByTokenAsync(token, { queryType: 'full' })
      .subscribe(tersus => {
        this.sourceTersus = tersus;
        this.sourceTersusListenerDestroyed$.next();
        this.baForm.get('fkSourceTersusId').patchValue(tersus.id, { emitEvent: false });
        this.setupSourceTersusListener(tersus.id);
      });
  }

  fetchAllFeasibleTuks$(): Observable<Tuks[]> {
    return this.tuksService.getAllFeasibleAsync(LayananType.BaPenyesuaianTuks);
  }

  fetchAllFeasibleTuks(): void {
    this.fetchAllFeasibleTuks$()
      .subscribe((tukses) => {
        this.feasibleTukses = tukses;
      });
  }

  onSearchCompany(keywords: string): void {
    if (!keywords || keywords.length < 3) { return; }
    this.companySearch$.next(keywords);
  }

  onCompanyRepresentativesChange(companyRepresentatives: string[]): void {
    this.baForm.get('companyRepresentatives').patchValue(companyRepresentatives);
  }

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPenyesuaianTersusDocumentType>): void {
    documentUpload<BeritaAcaraPenyesuaianTersusDocument, BeritaAcaraPenyesuaianTersusDocumentType>(this.baForm, document, config);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPenyesuaianTersusDocument>(this.baForm, upload);
  }

  fetchTersus$(tersusId: number): Observable<Tersus> {
    return this.tersusService.getAsync(tersusId, { queryType: 'full' });
  }

  fetchSourceTersus(tersusId: number, updateTersus: boolean = false): void {
    this.fetchTersus$(tersusId)
      .subscribe((tersus) => {
        if (updateTersus) {
          let existingDocuments = this.tersusForm.get('documents').value;
          let newTersus: Tersus = { ...tersus, documents: existingDocuments }
          this.tersusForm.patchValue(newTersus);
          setTimeout(() => this.updateTersus$.next(newTersus), 0);
          this.tersus = newTersus;
        }

        this.sourceTersus = JSON.parse(JSON.stringify(tersus));
      });
  }

  fetchTuks$(tuksId: number): Observable<Tuks> {
    return this.tuksService.getAsync(tuksId, { queryType: 'full' });
  }

  fetchSourceTuks(tuksId: number, updateTersus: boolean = false): void {
    this.fetchTuks$(tuksId)
      .subscribe((tuks) => {
        if (updateTersus) {
          let existingDocuments = this.tersusForm.get('documents').value;
          let tersusFromTuks = this.mapTersusFromTuks(tuks);
          let newTersus: Tersus = { ...tersusFromTuks, documents: existingDocuments }
          this.tersusForm.patchValue(newTersus);
          setTimeout(() => this.updateTersus$.next(newTersus), 0);
          this.tersus = newTersus;
        }
      });
  }

  onCategorySelectedChange(category: number): void {
    if ((category & PenyesuaianTersusCategory.GarisPantaiMenjadiTersus)
      && (category !== PenyesuaianTersusCategory.GarisPantaiMenjadiTersus)) {
      this.notification.error(null, 'Garis Pantai Menjadi Tersus harus berdiri sendiri.');
      this.removeCategoryFromForm(PenyesuaianTersusCategory.GarisPantaiMenjadiTersus);
      return;
    }

    if ((category & PenyesuaianTersusCategory.PemindahanAset)
      && (category !== PenyesuaianTersusCategory.PemindahanAset)) {
      this.notification.error(null, 'Pemindahan Aset harus berdiri sendiri.');
      this.removeCategoryFromForm(PenyesuaianTersusCategory.PemindahanAset);
      return;
    }

    if ((category & PenyesuaianTersusCategory.TuksMenjadiTersus)
      && (category !== PenyesuaianTersusCategory.TuksMenjadiTersus)) {
      this.notification.error(null, 'TUKS menjadi Tersus harus berdiri sendiri.');
      this.removeCategoryFromForm(PenyesuaianTersusCategory.TuksMenjadiTersus);
      return;
    }

    if ((category & PenyesuaianTersusCategory.Penyesuaian)
      && (category !== PenyesuaianTersusCategory.Penyesuaian)) {
      this.notification.error(null, 'Kategori Penyesuaian Tersus harus berdiri sendiri.');
      this.removeCategoryFromForm(PenyesuaianTersusCategory.Penyesuaian);
      return;
    }

    let tersusEnabledProperty: number = TersusEnabledProperty.Document;

    if (category & this.fullTersusFlag) {
      tersusEnabledProperty |= EnableTersusPropertyForCompany;
    }

    if (category & PenyesuaianTersusCategory.PenambahanBidangUsaha) {
      tersusEnabledProperty |= TersusEnabledProperty.Kbli;
    }

    if ((category & PenyesuaianTersusCategory.PenyusutanFasilitas) || (category & PenyesuaianTersusCategory.Penyesuaian)) {
      tersusEnabledProperty |= TersusEnabledProperty.Port
        | TersusEnabledProperty.Dock
        | TersusEnabledProperty.BreakWaterArea
        | TersusEnabledProperty.LandWorkArea
        | TersusEnabledProperty.WaterWorkArea
        | TersusEnabledProperty.PortInterestArea
        | TersusEnabledProperty.TechnicalData
        | TersusEnabledProperty.Facilities
        | TersusEnabledProperty.TersusPlan;
    }

    if (category & PenyesuaianTersusCategory.PerubahanPengawasUpt) {
      tersusEnabledProperty |= TersusEnabledProperty.PortAuthority | TersusEnabledProperty.NavigationDistrict;
    }

    if (category & PenyesuaianTersusCategory.TuksMenjadiTersus) {
      tersusEnabledProperty |= TersusEnabledProperty.LandWorkArea
        | TersusEnabledProperty.WaterWorkArea
        | TersusEnabledProperty.PortInterestArea
    }

    if (category & PenyesuaianTersusCategory.PemindahanAset) {
      tersusEnabledProperty |= TersusEnabledProperty.Document;
    }

    this.setupUploadConfigurations(this.baForm.get('documents').value, category);
    this.baForm.get('category').patchValue(category);
    this.tersusDocumentTypes = this.getTersusDocumentTypes(category);
    this.tersusEnabledProperty = tersusEnabledProperty;
  }

  onTersusFormSetupDone(isDone: boolean): void {
    isDone && this.tersus && setTimeout(() => this.updateTersus$.next(this.tersus), 0);
  }

  removeCategoryFromForm(category: PenyesuaianTersusCategory): void {
    this.baForm.get('categories').patchValue(
      this.baForm.get('categories').value.filter((c: PenyesuaianTersusCategory) => c !== category),
      { emitEvent: false }
    );
  }

  getEnabledCategories(category: number): PenyesuaianTersusCategory[] {
    let enabledCategories: PenyesuaianTersusCategory[] = [];
    (category & PenyesuaianTersusCategory.MemilikiLegalitasSebelumBerlakunyaPm12) && enabledCategories.push(PenyesuaianTersusCategory.MemilikiLegalitasSebelumBerlakunyaPm12);
    (category & PenyesuaianTersusCategory.PenambahanBidangUsaha) && enabledCategories.push(PenyesuaianTersusCategory.PenambahanBidangUsaha);
    (category & PenyesuaianTersusCategory.PenyusutanFasilitas) && enabledCategories.push(PenyesuaianTersusCategory.PenyusutanFasilitas);
    (category & PenyesuaianTersusCategory.PerubahanPengawasUpt) && enabledCategories.push(PenyesuaianTersusCategory.PerubahanPengawasUpt);
    (category & PenyesuaianTersusCategory.PerubahanNama) && enabledCategories.push(PenyesuaianTersusCategory.PerubahanNama);
    (category & PenyesuaianTersusCategory.TuksMenjadiTersus) && enabledCategories.push(PenyesuaianTersusCategory.TuksMenjadiTersus);
    (category & PenyesuaianTersusCategory.GarisPantaiMenjadiTersus) && enabledCategories.push(PenyesuaianTersusCategory.GarisPantaiMenjadiTersus);
    (category & PenyesuaianTersusCategory.PemindahanAset) && enabledCategories.push(PenyesuaianTersusCategory.PemindahanAset);
    (category & PenyesuaianTersusCategory.Penyesuaian) && enabledCategories.push(PenyesuaianTersusCategory.Penyesuaian);
    return enabledCategories;
  }

  getCategory(categories: PenyesuaianTersusCategory[]): number {
    let category: number = 0;
    categories.forEach(c => {
      category |= c;
    });
    return category;
  }

  getBeritaAcaraDocumentTypes(category: PenyesuaianTersusCategory): BeritaAcaraPenyesuaianTersusDocumentType[] {
    let documentTypes: BeritaAcaraPenyesuaianTersusDocumentType[] = getAllBeritaAcaraPenyesuaianTersusDocumentTypesForCompany(category);
    return documentTypes;
  }

  getTersusDocumentTypes(category: PenyesuaianTersusCategory): TersusDocumentType[] {
    let documentTypes: TersusDocumentType[] = getAllTersusDocumentTypesForPenyesuaian(category);
    return documentTypes;
  }

  clearTersus(): void {
    this.sourceTersus = null;
    this.baForm.get('tersus').setValue(createTersusFormWithRelation(this.formBuilder).value);
  }

  mapTersusFromTuks(tuks: Tuks): Tersus {
    let tersusForm = createTersusFormWithRelation(this.formBuilder);

    // MAP DOCKS
    let tersusDocks: TersusDock[] = tuks.tuksDocks.map(tuksDock => {
      let tersusDock: TersusDock = {
        dock: tuksDock.dock
      };
      return tersusDock;
    })

    // MAP KBLI
    let tersusKblis: TersusKbli[] = tuks.tuksKblis.map(tuksKbli => {
      let tersusKbli: TersusKbli = {
        kbli: tuksKbli.kbli,
        fkKbliId: tuksKbli.fkKbliId
      };
      return tersusKbli;
    });

    tersusForm.patchValue({ ...tuks, sbnpFacilities: [], tersusDocks, tersusKblis });
    let tersus: Tersus = tersusForm.value;
    return tersus;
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
