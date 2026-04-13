import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPenyesuaianTuksDocument } from "@app/core/models/gen/beritaAcaraPenyesuaianTuksDocument";
import { BeritaAcaraPenyesuaianTuksDocumentType } from "@app/core/models/gen/beritaAcaraPenyesuaianTuksDocumentType";
import { Company } from "@app/core/models/gen/company";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { LayananType } from "@app/core/models/gen/layananType";
import { PenyesuaianTuksCategory } from "@app/core/models/gen/penyesuaianTuksCategory";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Tersus } from "@app/core/models/gen/tersus";
import { Tuks } from "@app/core/models/gen/tuks";
import { TuksDock } from "@app/core/models/gen/tuksDock";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";
import { TuksEnabledProperty } from "@app/core/models/gen/tuksEnabledProperty";
import { TuksKbli } from "@app/core/models/gen/tuksKbli";
import { Upload } from "@app/core/models/gen/upload";
import { AuthService } from "@app/core/services/auth.service";
import { BeritaAcaraPenyesuaianTuksService } from "@app/core/services/sehati/beritaAcaraPenyesuaianTuks.service";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { TersusService } from "@app/core/services/sehati/tersus.service";
import { TuksService } from "@app/core/services/sehati/tuks.service";
import { SharedService } from "@app/core/services/shared.service";
import { ArrayValidators } from "@app/core/validators/array.validators";
import { requiredIfValidator } from "@app/core/validators/required-if.validator";
import { getAllBeritaAcaraPenyesuaianTuksDocumentTypesForCompany, getBeritaAcaraPenyesuaianTuksDocumentConfigurations } from "@app/modules/layanan/configs/tuks/berita-acara-penyesuaian-tuks-document.config";
import { getAllTuksDocumentTypesForPenyesuaian } from "@app/modules/layanan/configs/tuks/tuks-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Observable, ReplaySubject, Subject, debounceTime, distinctUntilChanged, filter, forkJoin, map, pairwise, startWith, takeUntil } from "rxjs";
import { EnableTuksPropertyForCompany, EnableTuksPropertyForDocumentOnly, createTuksFormWithRelation } from "../../components/tuks-form";

@Component({
  selector: 'app-berita-acara-penyesuaian-tuks-form',
  templateUrl: './berita-acara-penyesuaian-tuks-form.component.html',
  styleUrl: './berita-acara-penyesuaian-tuks-form.component.less'
})
export class BeritaAcaraPenyesuaianTuksFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  sourceTuksListenerDestroyed$: Subject<void> = new Subject<void>();
  sourceTersusListenerDestroyed$: Subject<void> = new Subject<void>();

  baForm: FormGroup;
  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;

  uploadConfigurations: DocumentUploadConfiguration<BeritaAcaraPenyesuaianTuksDocumentType>[] = [];

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  tuks: Tuks;
  sourceTuks: Tuks;
  feasibleTukses: Tuks[] = [];

  sourceTersus: Tersus;
  feasibleTersuses: Tersus[] = [];

  tuksEnabledProperty: number = EnableTuksPropertyForDocumentOnly;
  tuksDocumentTypes: TuksDocumentType[] = [];
  updateTuks$: ReplaySubject<Tuks> = new ReplaySubject(1);

  PenyesuaianTuksCategory = PenyesuaianTuksCategory;
  SehatiRole = SehatiRole;

  hasSourceTuks = PenyesuaianTuksCategory.PenambahanBidangUsaha
    | PenyesuaianTuksCategory.PenyusutanFasilitas
    | PenyesuaianTuksCategory.PerubahanPengawasUpt
    | PenyesuaianTuksCategory.PerubahanNama
    | PenyesuaianTuksCategory.MemilikiLegalitasSebelumBerlakunyaPm12
    | PenyesuaianTuksCategory.PemindahanAset
    | PenyesuaianTuksCategory.Penyesuaian;

  fullTuksFlag = PenyesuaianTuksCategory.MemilikiLegalitasSebelumBerlakunyaPm12
    | PenyesuaianTuksCategory.GarisPantaiMenjadiTuks;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private companyService: CompanyService,
    private baService: BeritaAcaraPenyesuaianTuksService,
    private authService: AuthService,
    private sharedService: SharedService,
    private tuksService: TuksService,
    private tersusService: TersusService
  ) {
    this.baForm = this.createBeritaAcaraForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Berita Acara Penyesuaian Pengoperasian Tuks');

    let baId = parseInt(this.route.snapshot.params['baId']);
    if (baId) {
      let beritaAcara$ = this.baService.getAsync(baId, { queryType: 'full' })
      forkJoin([this.fetchAllFeasibleTuks$(), this.fetchAllFeasibleTersus$(), beritaAcara$])
        .subscribe(([feasibleTukses, feasibleTersuses, entity]) => {
          this.feasibleTukses = feasibleTukses;
          this.feasibleTersuses = feasibleTersuses;

          this.companies = [entity.company];
          this.tuks = entity.tuks;

          this.baForm.patchValue(entity, { emitEvent: false });
          this.baForm.get('fkCompanyId').patchValue(entity.fkCompanyId);
          this.baForm.get('categories').patchValue(this.getEnabledCategories(entity.category));

          if (entity.fkSourceTuksId) {
            if (entity.pemindahanAsetToken)
              this.fetchTuksByToken(entity.pemindahanAsetToken);
            else
              this.fetchSourceTuks(entity.fkSourceTuksId);
          }

          this.setupSourceTuksListener(entity.fkSourceTuksId);
          this.setupSourceTersusListener(entity.fkSourceTersusId);
          this.onCategorySelectedChange(entity.category);
          this.updateTuks$.next(this.tuks);
        });
    } else {
      this.setupSourceTuksListener(null);
      this.setupSourceTersusListener(null);
      this.setupUploadConfigurations([], PenyesuaianTuksCategory.None);
      this.fetchAllFeasibleTuks();
      this.fetchAllFeasibleTersus();
      this.setupCompanyIdListener();
    }

    this.setupCompanySearch();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
    this.sourceTuksListenerDestroyed$.next();
    this.sourceTuksListenerDestroyed$.complete();
    this.sourceTersusListenerDestroyed$.next();
    this.sourceTersusListenerDestroyed$.complete();
  }

  get f() { return this.baForm.controls; }
  get tuksForm() { return this.baForm.get('tuks') as FormGroup; }

  createBeritaAcaraForm(formBuilder: FormBuilder): FormGroup {
    let tuksForm = createTuksFormWithRelation(formBuilder);

    let form = formBuilder.group({
      id: [0, [Validators.required]],
      auditPlanDate: [null, [Validators.required]],
      category: [0, [Validators.required]],
      companyRepresentatives: [[], [ArrayValidators.minLength(1)]],
      tuks: tuksForm,
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      fkTuksId: [0, [Validators.required]],
      fkSourceTuksId: [null, []],
      fkSourceTersusId: [null, [requiredIfValidator(() => (form.get('category').value & PenyesuaianTuksCategory.TersusMenjadiTuks) !== 0)]],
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
          tuksForm.get('fkCompanyId').patchValue(null);
          tuksForm.get('fkOwnerId').patchValue(null);
        } else {
          this.selectedCompany = company;
          form.get('fkOwnerId').patchValue(company.id as any);
          tuksForm.get('fkCompanyId').patchValue(company.id as any);
          tuksForm.get('fkOwnerId').patchValue(company.id as any);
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
        this.fetchTuksByToken(token);
      });

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.baForm);
    if (this.baForm.invalid)
      return;

    this.isSubmitting = true;

    let isTersusMenjadiTuks = (this.baForm.get('category').value & PenyesuaianTuksCategory.TersusMenjadiTuks) !== 0;
    let formValue = isTersusMenjadiTuks ? this.baForm.getRawValue() : this.baForm.value;

    this.baService.createOrUpdateAsync(formValue)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.baForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/layanan/tuks/penyesuaian/berita-acara');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  setupSourceTuksListener(sourceTuksId: number): void {
    this.baForm.get('fkSourceTuksId').valueChanges
      .pipe(startWith(sourceTuksId), pairwise(), takeUntil(this.sourceTuksListenerDestroyed$))
      .subscribe(([previousTuksId, tuksId]) => {
        let category = this.baForm.get('category').value;
        if (category & this.hasSourceTuks) {
          let updateTuks = previousTuksId !== tuksId;
          if (!tuksId)
            this.clearTuks();
          else if (updateTuks)
            this.fetchSourceTuks(tuksId, updateTuks);
        }
      });
  }

  setupSourceTersusListener(sourceTersusId: number): void {
    this.baForm.get('fkSourceTersusId').valueChanges
      .pipe(startWith(sourceTersusId), pairwise(), takeUntil(this.sourceTersusListenerDestroyed$))
      .subscribe(([previousTersusId, tersusId]) => {
        let category = this.baForm.get('category').value;
        if (category & PenyesuaianTuksCategory.TersusMenjadiTuks) {
          let updateTersus = previousTersusId !== tersusId;
          if (!tersusId) // Unselect tersus, clear tuks
            this.clearTuks();
          else if (updateTersus)
            this.fetchSourceTersus(tersusId, updateTersus);
        }
      });
  }

  setupUploadConfigurations(documents: BeritaAcaraPenyesuaianTuksDocument[], category: PenyesuaianTuksCategory): void {
    this.uploadConfigurations = getBeritaAcaraPenyesuaianTuksDocumentConfigurations(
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

  fetchAllFeasibleTuks$(): Observable<Tuks[]> {
    return this.tuksService.getAllFeasibleAsync(LayananType.BaPenyesuaianTuks);
  }

  fetchAllFeasibleTuks(): void {
    this.fetchAllFeasibleTuks$()
      .subscribe((tukses) => {
        this.feasibleTukses = tukses;
      });
  }

  fetchTuksByToken(token: string): void {
    this.tuksService
      .getByTokenAsync(token, { queryType: 'full' })
      .subscribe(tuks => {
        this.sourceTuks = tuks;
        this.sourceTuksListenerDestroyed$.next();
        this.baForm.get('fkSourceTuksId').patchValue(tuks.id, { emitEvent: false });
        this.setupSourceTuksListener(tuks.id);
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

  onSearchCompany(keywords: string): void {
    if (!keywords || keywords.length < 3) { return; }
    this.companySearch$.next(keywords);
  }

  onCompanyRepresentativesChange(companyRepresentatives: string[]): void {
    this.baForm.get('companyRepresentatives').patchValue(companyRepresentatives);
  }

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPenyesuaianTuksDocumentType>): void {
    documentUpload<BeritaAcaraPenyesuaianTuksDocument, BeritaAcaraPenyesuaianTuksDocumentType>(this.baForm, document, config);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPenyesuaianTuksDocument>(this.baForm, upload);
  }

  fetchTuks$(tuksId: number): Observable<Tuks> {
    return this.tuksService.getAsync(tuksId, { queryType: 'full' });
  }

  fetchSourceTuks(tuksId: number, updateTuks: boolean = false): void {
    this.fetchTuks$(tuksId)
      .subscribe((tuks) => {
        if (updateTuks) {
          let existingDocuments = this.tuksForm.get('documents').value;
          let newTuks: Tuks = { ...tuks, documents: existingDocuments }
          this.tuksForm.patchValue(newTuks);
          setTimeout(() => this.updateTuks$.next(newTuks), 0);
          this.tuks = newTuks;
        }

        this.sourceTuks = JSON.parse(JSON.stringify(tuks));
      });
  }

  fetchTersus$(tersusId: number): Observable<Tersus> {
    return this.tersusService.getAsync(tersusId, { queryType: 'full' });
  }

  fetchSourceTersus(tersusId: number, updateTuks: boolean = false): void {
    this.fetchTersus$(tersusId)
      .subscribe((tersus) => {
        if (updateTuks) {
          let existingDocuments = this.tuksForm.get('documents').value;
          let tuksFromTersus = this.mapTuksFromTersus(tersus);
          let newTuks: Tuks = { ...tuksFromTersus, documents: existingDocuments }
          this.tuksForm.patchValue(newTuks);
          setTimeout(() => this.updateTuks$.next(newTuks), 0);
          this.tuks = newTuks;
        }
      });
  }

  onCategorySelectedChange(category: number): void {
    if ((category & PenyesuaianTuksCategory.GarisPantaiMenjadiTuks)
      && (category !== PenyesuaianTuksCategory.GarisPantaiMenjadiTuks)) {
      this.notification.error(null, 'Garis Pantai Menjadi Tuks harus berdiri sendiri.');
      this.removeCategoryFromForm(PenyesuaianTuksCategory.GarisPantaiMenjadiTuks);
      return;
    }

    if ((category & PenyesuaianTuksCategory.PemindahanAset)
      && (category !== PenyesuaianTuksCategory.PemindahanAset)) {
      this.notification.error(null, 'Pemindahan Aset harus berdiri sendiri.');
      this.removeCategoryFromForm(PenyesuaianTuksCategory.PemindahanAset);
      return;
    }

    if ((category & PenyesuaianTuksCategory.TersusMenjadiTuks)
      && (category !== PenyesuaianTuksCategory.TersusMenjadiTuks)) {
      this.notification.error(null, 'Tersus menjadi TUKS harus berdiri sendiri.');
      this.removeCategoryFromForm(PenyesuaianTuksCategory.TersusMenjadiTuks);
      return;
    }

    if ((category & PenyesuaianTuksCategory.Penyesuaian)
      && (category !== PenyesuaianTuksCategory.Penyesuaian)) {
      this.notification.error(null, 'Kategori Penyesuaian TUKS harus berdiri sendiri.');
      this.removeCategoryFromForm(PenyesuaianTuksCategory.Penyesuaian);
      return;
    }

    let tuksEnabledProperty: number = TuksEnabledProperty.Document;

    if (category & this.fullTuksFlag) {
      tuksEnabledProperty |= EnableTuksPropertyForCompany;
    }

    if (category & PenyesuaianTuksCategory.PenambahanBidangUsaha) {
      tuksEnabledProperty |= TuksEnabledProperty.Kbli;
    }

    if ((category & PenyesuaianTuksCategory.PenyusutanFasilitas) || (category & PenyesuaianTuksCategory.Penyesuaian)) {
      tuksEnabledProperty |= TuksEnabledProperty.Port
        | TuksEnabledProperty.Dock
        | TuksEnabledProperty.BreakWaterArea
        | TuksEnabledProperty.TechnicalData
        | TuksEnabledProperty.Facilities
        | TuksEnabledProperty.TuksPlan;
    }

    if (category & PenyesuaianTuksCategory.PerubahanPengawasUpt) {
      tuksEnabledProperty |= TuksEnabledProperty.PortAuthority | TuksEnabledProperty.NavigationDistrict;
    }

    if (category & PenyesuaianTuksCategory.TersusMenjadiTuks) {
      tuksEnabledProperty |= TuksEnabledProperty.Document;
    }

    if (category & PenyesuaianTuksCategory.PemindahanAset) {
      tuksEnabledProperty |= TuksEnabledProperty.Document;
    }

    this.setupUploadConfigurations(this.baForm.get('documents').value, category);
    this.baForm.get('category').patchValue(category);
    this.tuksDocumentTypes = this.getTuksDocumentTypes(category);
    this.tuksEnabledProperty = tuksEnabledProperty;
  }

  onTuksFormSetupDone(isDone: boolean): void {
    isDone && this.tuks && setTimeout(() => this.updateTuks$.next(this.tuks), 0);
  }

  removeCategoryFromForm(category: PenyesuaianTuksCategory): void {
    this.baForm.get('categories').patchValue(
      this.baForm.get('categories').value.filter((c: PenyesuaianTuksCategory) => c !== category),
      { emitEvent: false }
    );
  }

  getEnabledCategories(category: number): PenyesuaianTuksCategory[] {
    let enabledCategories: PenyesuaianTuksCategory[] = [];
    (category & PenyesuaianTuksCategory.MemilikiLegalitasSebelumBerlakunyaPm12) && enabledCategories.push(PenyesuaianTuksCategory.MemilikiLegalitasSebelumBerlakunyaPm12);
    (category & PenyesuaianTuksCategory.PenambahanBidangUsaha) && enabledCategories.push(PenyesuaianTuksCategory.PenambahanBidangUsaha);
    (category & PenyesuaianTuksCategory.PenyusutanFasilitas) && enabledCategories.push(PenyesuaianTuksCategory.PenyusutanFasilitas);
    (category & PenyesuaianTuksCategory.PerubahanPengawasUpt) && enabledCategories.push(PenyesuaianTuksCategory.PerubahanPengawasUpt);
    (category & PenyesuaianTuksCategory.PerubahanNama) && enabledCategories.push(PenyesuaianTuksCategory.PerubahanNama);
    (category & PenyesuaianTuksCategory.TersusMenjadiTuks) && enabledCategories.push(PenyesuaianTuksCategory.TersusMenjadiTuks);
    (category & PenyesuaianTuksCategory.GarisPantaiMenjadiTuks) && enabledCategories.push(PenyesuaianTuksCategory.GarisPantaiMenjadiTuks);
    (category & PenyesuaianTuksCategory.PemindahanAset) && enabledCategories.push(PenyesuaianTuksCategory.PemindahanAset);
    (category & PenyesuaianTuksCategory.Penyesuaian) && enabledCategories.push(PenyesuaianTuksCategory.Penyesuaian);
    return enabledCategories;
  }

  getCategory(categories: PenyesuaianTuksCategory[]): number {
    let category: number = 0;
    categories.forEach(c => {
      category |= c;
    });
    return category;
  }

  getBeritaAcaraDocumentTypes(category: PenyesuaianTuksCategory): BeritaAcaraPenyesuaianTuksDocumentType[] {
    let documentTypes: BeritaAcaraPenyesuaianTuksDocumentType[] = getAllBeritaAcaraPenyesuaianTuksDocumentTypesForCompany(category);
    return documentTypes;
  }

  getTuksDocumentTypes(category: PenyesuaianTuksCategory): TuksDocumentType[] {
    let documentTypes: TuksDocumentType[] = getAllTuksDocumentTypesForPenyesuaian(category);
    return documentTypes;
  }

  clearTuks(): void {
    this.sourceTuks = null;
    this.baForm.get('tuks').setValue(createTuksFormWithRelation(this.formBuilder).value);
  }

  mapTuksFromTersus(tersus: Tersus): Tuks {
    let tuksForm = createTuksFormWithRelation(this.formBuilder);

    // MAP DOCKS
    let tuksDocks: TuksDock[] = tersus.tersusDocks.map(tersusDock => {
      let tuksDock: TuksDock = {
        dock: tersusDock.dock
      };
      return tuksDock;
    })

    // MAP KBLI
    let tuksKblis: TuksKbli[] = tersus.tersusKblis.map(tersusKbli => {
      let tuksKbli: TuksKbli = {
        kbli: tersusKbli.kbli,
        fkKbliId: tersusKbli.fkKbliId
      };
      return tersusKbli;
    });

    tuksForm.patchValue({ ...tersus, sbnpFacilities: [], tuksDocks, tuksKblis });
    let tuks: Tuks = tuksForm.value;
    return tuks;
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
