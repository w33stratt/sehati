import {
  Component,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Company } from '@app/core/models/gen/company';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { AuthService } from '@app/core/services/auth.service';
import { CompanyService } from '@app/core/services/sehati/company.service';
import { SharedService } from '@app/core/services/shared.service';
import {
  debounceTime,
  filter,
  map,
  ReplaySubject,
  Subject,
  takeUntil,
} from 'rxjs';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { documentValidator } from '@app/core/validators/document.validator';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { validateAllFormFields } from '@app/core/helpers/form';
import { LayananType } from '@app/core/models/gen/layananType';
import { Upload } from '@app/core/models/gen/upload';
import { documentUpload, documentUploadRemove } from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { v4 as uuidv4 } from 'uuid';
import { RsoDocumentType } from '@app/core/models/gen/rsoDocumentType';
import { RsoCategories } from '@app/core/models/gen/rsoCategories';
import { RsoService } from '@app/core/services/sehati/rso.service';
import { getRsoConfigurations } from '@app/modules/layanan/configs/rso/rso.config';
import { RsoDocument } from '@app/core/models/gen/rsoDocument';
import { Kbli } from '@app/core/models/gen/kbli';
import { KbliService } from '@app/core/services/sehati/kbli.service';
import { RsoExpert } from '@app/core/models/gen/rsoExpert';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { RsoStatus } from '@app/core/models/gen/rsoStatus';
import { RsoTask } from '@app/core/models/gen/rsoTask';

const DEFAULT_KBLI = '70202';

@Component({
  selector: 'app-rso-form',
  templateUrl: './rso-form.component.html',
  styleUrls: ['./rso-form.component.less'],
})
export class RsoFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  isSubmitting: boolean = false;
  layananType = LayananType.Rso;

  rsoForm: FormGroup;
  RsoDocumentType = RsoDocumentType;

  selectedKbli: Kbli;
  kblis: Kbli[] = [];
  kbliSearch$: ReplaySubject<string> = new ReplaySubject<string>(1);

  uploadConfigurations: DocumentUploadConfiguration<any>[] = [];

  onEvaluatorEdit: boolean = false;

  redirectFromTask: RsoTask;

  categories = [
    {
      label: 'Penetapan',
      value: RsoCategories.Penetapan,
    },
    {
      label: 'Perpanjangan',
      value: RsoCategories.Perpanjangan,
    },
  ];

  commonDocuments: number[] = [
    RsoDocumentType.SuratPermohonan,
    RsoDocumentType.AktaNotaris,
    RsoDocumentType.NIB,
    RsoDocumentType.NPWP,
  ];
  PerpanjanganDocuments: number[] = [RsoDocumentType.SKTerakhirPenetapanRSO];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sharedService: SharedService,
    private authService: AuthService,
    private location: Location,
    private formBuilder: FormBuilder,
    private notificationService: NzNotificationService,
    private kbliService: KbliService,
    private permitService: RsoService,
    private companyService: CompanyService
  ) {
    this.rsoForm = this.createRsoForm(this.formBuilder);
  }

  get f() {
    return this.rsoForm.controls;
  }

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  SehatiRole = SehatiRole;

  async ngOnInit() {
    this.sharedService.setTitle('Form RSO');

     // get query params
     this.route.queryParams.subscribe((params) => {
      this.redirectFromTask = params.from;

      if(this.redirectFromTask === RsoTask.EvaluatorApproval){
        this.sharedService.setTitle('Form Verifikasi Evaluator');
      }
    });

    let id = parseInt(this.route.snapshot.params['id']);

    if (id) {
      let entity$ = this.permitService.getAsync(id, { queryType: 'full' });

      entity$.subscribe(async (entity) => {
        // set selected options
        this.kblis = [entity.kbli];

        this.companies = [entity.company];
        this.rsoForm.patchValue(entity);
        this.setupUploadConfigurations(entity.documents);

        this.setOnEvaluatorEditValidator(entity.lastStatus === RsoStatus.PresentationUpload);

        // trigger category change
        this.onCategoryChange();
      });
    } else {
      //get default kbli
      await this.kbliService.getAsync(DEFAULT_KBLI).subscribe((kbli) => {
        this.kblis = [kbli];
        this.rsoForm.get('fkKbliId').patchValue(kbli.id);
      });
    }

    this.setupCompanyIdListener();
    this.setupCompanySearch();
    this.setupKbliSearch();
  }

  setOnEvaluatorEditValidator(isOnEvaluatorEdit: boolean): void {
    if(isOnEvaluatorEdit){
      this.rsoForm.get('category').disable({ emitEvent: false });
    }
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  getDocumentByCategory() {
    if (!this.rsoForm) return this.commonDocuments;
    const category = this.f.category.value;
    return [
      ...this.commonDocuments,
      ...(category === RsoCategories.Perpanjangan
        ? this.PerpanjanganDocuments
        : []),
    ];
  }

  onCategoryChange(): void {
    const docs = this.getDocumentByCategory();

    this.uploadConfigurations = getRsoConfigurations(
      this.permitService,
      this.rsoForm.get('documents').value,
      docs
    );

    this.f.documents.setValidators([documentValidator<any>(docs)]);
    this.f.documents.updateValueAndValidity();
  }

  setupUploadConfigurations(documents: any[]): void {
    this.uploadConfigurations = getRsoConfigurations(
      this.permitService,
      documents,
      this.commonDocuments
    );
  }

  createRsoForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      category: [null, [Validators.required]],
      fkCompanyId: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      fkKbliId: [null, [Validators.required]],
      legalEntityValidation: [null, [Validators.required]],
      legalEntityApprovalName: [null, [Validators.required]],
      legalEntityApprovalDate: [null, [Validators.required]],
      companyLeaderName: [null, [Validators.required]],
      personInCharge: [null, [Validators.required]],

      documents: [[], [documentValidator<any>(this.getDocumentByCategory())]],
      experts: [[], [ArrayValidators.minLength(1)]],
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
        this.rsoForm.get('fkCompanyId').patchValue(company.id);
      });
  }

  onSearchCompany(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.companySearch$.next(keywords);
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<any>,
  ): void {
    const id = this.f.id.value;

    documentUpload<RsoDocument, RsoDocumentType>(
      this.rsoForm,
      document,
      config,
      id ?? 0,
    );
  }

  back(): void {
    // check if back location is current location
    if (this.location.path() === '/layanan/rso/create') {
      this.router.navigateByUrl('/layanan/rso');
      return;
    }

    this.location.back();
  }

  onSubmit(): void {
    if (!this.rsoForm.valid) {
      validateAllFormFields(this.rsoForm);

      return;
    }

    this.isSubmitting = true;
    const { ...rest } = this.rsoForm.value;

    this.permitService.createOrUpdateAsync(this.rsoForm.value).subscribe({
      next: (result) => {
        this.notificationService.success(null, 'Penyimpanan berhasil.');
        this.rsoForm.get('id').patchValue(result);
        this.isSubmitting = false;

        if (!this.redirectFromTask) {
          this.router.navigateByUrl('/layanan/rso');
          return;
        }

        if (this.redirectFromTask === RsoTask.EvaluatorApproval) {
          this.router.navigateByUrl('/layanan/rso/evaluator-approval');
          return;
        }
      },
      error: (error) => {
        let message = error.error?.detail || 'Penyimpanan gagal.';
        this.notificationService.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<RsoDocument>(this.rsoForm, upload);
  }

  onDocumentAdd(config: DocumentUploadConfiguration<RsoDocumentType>): void {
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

  onDocumentRemove(config: DocumentUploadConfiguration<RsoDocumentType>): void {
    if (config.data) {
      let rsoDocumentControl = this.rsoForm.get('documents');
      let rsoDocuments: RsoDocument[] = rsoDocumentControl.value;
      rsoDocumentControl.patchValue([
        ...rsoDocuments.filter((e) => e.fkUploadId !== config.data.fkUploadId),
      ]);
    }

    let index = this.uploadConfigurations.findIndex((e) => e.id === config.id);
    this.uploadConfigurations.splice(index, 1);
  }

  setupKbliSearch(): void {
    this.kbliSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.kbliService
          .getAllAsync({ keywords: keywords, isLeaf: true })
          .subscribe((kblis) => {
            this.kblis = kblis;
          });
      });
  }

  onSearchKbli(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }
    this.kbliSearch$.next(keywords);
  }

  onExpertChange(experts: RsoExpert[]): void {
    this.rsoForm.get('experts').patchValue(experts);
  }
}
