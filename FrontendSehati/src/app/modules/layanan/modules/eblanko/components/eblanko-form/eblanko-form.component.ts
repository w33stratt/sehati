import {
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Company } from '@app/core/models/gen/company';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { AuthService } from '@app/core/services/auth.service';
import { CompanyService } from '@app/core/services/sehati/company.service';
import { SharedService } from '@app/core/services/shared.service';
import {
  debounceTime,
  filter,
  map,
  Observable,
  ReplaySubject,
  Subject,
  takeUntil,
} from 'rxjs';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { validateAllFormFields } from '@app/core/helpers/form';
import { LayananType } from '@app/core/models/gen/layananType';
import { EblankoDocumentType } from '@app/core/models/gen/eblankoDocumentType';
import { EblankoCategory } from '@app/core/models/gen/eblankoCategory';
import { createEblankoForm, hasBerthingContributionService, hasBerthingContributionServiceInfo, hasCargoService, hasCargoServiceInfo, hasConcessionService, hasConcessionServiceInfo, hasEquipmentServiceInfo, hasGlobalService, hasGlobalServiceInfo, hasMasterCableService, hasPort, hasPortOtherServiceInfo, hasPupService, hasPupServiceInfo, hasSbnpServiceInfo, hasStevedoringService, hasStevedoringServiceInfo, hasSubmissionDate, hasVessel, hasVesselServiceInfo, hasVesselTrafficServiceInfo, hasWaterwayUsageServiceInfo, populateBerthingContributionServiceInfos, populateCargoServiceInfos, populateConcessionServiceInfos, populateEquipmentServiceInfos, populateGlobalServiceInfos, populatePortOtherServiceInfos, populatePupServiceInfos, populateSbnpServiceInfos, populateStevedoringServiceInfos, populateVesselServiceInfos, populateVesselTrafficServiceInfos, populateWaterwayUsageServiceInfos } from '../../eblanko-form';
import { EblankoService } from '@app/core/services/sehati/eblanko.service';
import { SatuanKerja } from '@app/core/models/gen/satuanKerja';
import { SatuanKerjaService } from '@app/core/services/sehati/satuanKerja.service';
import { PaymentDetail } from '@app/core/models/gen/paymentDetail';
import { Payment } from '@app/core/models/gen/payment';
import { EblankoTask } from '@app/core/models/gen/eblankoTask';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { documentUpload, documentUploadRemove } from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { EblankoDocument } from '@app/core/models/gen/eblankoDocument';
import { getEblankoConfigurations } from '@app/modules/layanan/configs/eblanko/eblanko.config';
import { Upload } from '@app/core/models/gen/upload';
import { EblankoCompanyType } from '@app/core/models/gen/eblankoCompanyType';
import { generatePaymentFromPaymentDetails } from '../../helpers/pnbp-tariff';

const DEBOUNCE_TIME = 300;

@Component({
  selector: 'app-eblanko-form',
  templateUrl: './eblanko-form.component.html',
  styleUrls: ['./eblanko-form.component.less'],
})
export class EblankoFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  isSubmitting: boolean = false;
  layananType = LayananType.Rso;

  eblankoForm: FormGroup;
  EblankoDocumentType = EblankoDocumentType;
  hasVessel = hasVessel;
  hasCargoService = hasCargoService;
  hasPort = hasPort;
  hasCargoServiceInfo = hasCargoServiceInfo;
  hasVesselServiceInfo = hasVesselServiceInfo;
  hasSubmissionDate = hasSubmissionDate;
  hasSbnpServiceInfo = hasSbnpServiceInfo;
  hasEquipmentServiceInfo = hasEquipmentServiceInfo;
  hasPortOtherServiceInfo = hasPortOtherServiceInfo;
  hasConcessionServiceInfo = hasConcessionServiceInfo;
  hasConcessionService = hasConcessionService;
  hasVesselTrafficServiceInfo = hasVesselTrafficServiceInfo;
  hasPupService = hasPupService;
  hasPupServiceInfo = hasPupServiceInfo;
  hasBerthingContributionService = hasBerthingContributionService;
  hasBerthingContributionServiceInfo = hasBerthingContributionServiceInfo;
  hasStevedoringService = hasStevedoringService;
  hasMasterCableService = hasMasterCableService;
  hasStevedoringServiceInfo = hasStevedoringServiceInfo;
  hasGlobalService = hasGlobalService;
  hasGlobalServiceInfo = hasGlobalServiceInfo;
  hasWaterwayUsageServiceInfo = hasWaterwayUsageServiceInfo;

  uploadConfigurations: DocumentUploadConfiguration<any>[] = [];

  categories = Object.entries(EblankoCategory).map(([key, value]) => {
    if (!isNaN(Number(key))) {
      return { key: Number(key), value: Number(key) as unknown as EblankoCategory };
    }
  }).filter((e) => e);

  portAuthoritySearch$: ReplaySubject<string> = new ReplaySubject(1);
  portAuthorities: SatuanKerja[] = [];

  redirectFromTask: EblankoTask;

  isRoleCompany: boolean = false;

  EblankoCompanyType = EblankoCompanyType;

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];
  isCompany$: Observable<boolean>;

  SehatiRole = SehatiRole;

  currentUserSatker: SatuanKerja;
  currentUserSatkerLoading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sharedService: SharedService,
    private authService: AuthService,
    private location: Location,
    private formBuilder: FormBuilder,
    private notificationService: NzNotificationService,
    private satuanKerjaService: SatuanKerjaService,
    private permitService: EblankoService,
    private companyService: CompanyService
  ) {
    this.eblankoForm = this.constructForm(this.formBuilder);
  }

  get f() {
    return this.eblankoForm.controls;
  }

  async ngOnInit() {
    this.sharedService.setTitle('Form E-Blanko');

    // get query params
    this.route.queryParams.subscribe((params) => {
      this.redirectFromTask = params.from;
    });

    let id = parseInt(this.route.snapshot.params['id']);

    this.isCompany$ = this.authService.isUserInRoles([SehatiRole.Company]);
    this.isCompany$.subscribe((isCompany) => {
      this.isRoleCompany = isCompany;
      if (isCompany) {
        this.eblankoForm.get('payment').disable({ emitEvent: false });
        this.eblankoForm.get('note').disable({ emitEvent: false });
      } else {
        this.eblankoForm.get('payment').enable({ emitEvent: false });
        this.eblankoForm.get('note').enable({ emitEvent: false });
      }
    });

    this.authService.isUserInRoles([SehatiRole.Administrator, SehatiRole.Company]).subscribe((isAdminOrCompany) => {
      if (!isAdminOrCompany) {
        this.authService.getCurrentUser().subscribe((user) => {
          if (user) {
            const userObject = user as any;
            this.setSatkerValue(userObject.satuan_kerja_id);
          }
        });
      }
    })

    if (id) {
      let entity$ = this.permitService.getAsync(id, { queryType: 'full' });

      entity$.subscribe(async (entity) => {
        this.companies = entity.company ? [entity.company] : [];
        if (this.currentUserSatker) {
          entity.fkSatuanKerjaId = this.currentUserSatker.id;
        }
        this.eblankoForm.patchValue(entity);
        this.eblankoForm.get('categories').patchValue(this.getEnabledCategories(entity.category));

        this.eblankoForm.get('paymentDetails').patchValue(entity.payment?.paymentDetails ?? []);
        if (entity.cargoServiceInfos?.length) {
          populateCargoServiceInfos(this.eblankoForm, entity.cargoServiceInfos);
        }
        if (entity.vesselServiceInfos?.length) {
          populateVesselServiceInfos(this.eblankoForm, entity.vesselServiceInfos);
        }
        if (entity.sbnpServiceInfos?.length) {
          populateSbnpServiceInfos(this.eblankoForm, entity.sbnpServiceInfos);
        }

        if (entity.equipmentServiceInfos?.length) {
          populateEquipmentServiceInfos(this.eblankoForm, entity.equipmentServiceInfos);
        }

        if (entity.portOtherServiceInfos?.length) {
          populatePortOtherServiceInfos(this.eblankoForm, entity.portOtherServiceInfos);
        }

        if (entity.concessionServiceInfos?.length) {
          populateConcessionServiceInfos(this.eblankoForm, entity.concessionServiceInfos);
        }

        if (entity.vesselTrafficServiceInfos?.length) {
          populateVesselTrafficServiceInfos(this.eblankoForm, entity.vesselTrafficServiceInfos);
        }

        if (entity.pupServiceInfos?.length) {
          populatePupServiceInfos(this.eblankoForm, entity.pupServiceInfos);
        }

        if (entity.berthingContributionServiceInfos?.length) {
          populateBerthingContributionServiceInfos(this.eblankoForm, entity.berthingContributionServiceInfos);
        }

        if (entity.stevedoringServiceInfos?.length) {
          populateStevedoringServiceInfos(this.eblankoForm, entity.stevedoringServiceInfos);
        }

        if (entity.globalServiceInfos?.length) {
          populateGlobalServiceInfos(this.eblankoForm, entity.globalServiceInfos);
        }

        if (entity.waterwayUsageServiceInfos?.length) {
          populateWaterwayUsageServiceInfos(this.eblankoForm, entity.waterwayUsageServiceInfos);
        }

        if (entity.satuanKerja) {
          this.portAuthorities = [entity.satuanKerja];
        }
        this.setupUploadConfigurations(entity.documents);
        this.setSatkerValue(entity.fkSatuanKerjaId);
      });
    } else {
      this.eblankoForm.get('paymentDetails').patchValue([]);

      if (this.isRoleCompany) {
        this.eblankoForm.get('submissionDate')?.setValue(new Date());
      }

      this.setupUploadConfigurations([]);
      this.onCompanyTypeChanges(EblankoCompanyType.User);
    }

    this.setupCompanyIdListener();
    this.setupCompanySearch();
    this.setupPortAuthoritySearch();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  constructForm(formBuilder: FormBuilder): FormGroup {
    let form = createEblankoForm(formBuilder);

    form.get('categories').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe((categories: number[]) => {

        let category = this.getCategory(categories);
        let existingCategory = form.get('category').value;

        if (this.hasSubmissionDateRequired(category)) {
          if (!form.contains('submissionDate')) {
            form.addControl('submissionDate', new FormControl(null, Validators.required));
          } else {
            const submissionDateControl = form.get('submissionDate');
            if (submissionDateControl && !submissionDateControl.hasValidator(Validators.required)) {
              submissionDateControl.addValidators(Validators.required);
              submissionDateControl.updateValueAndValidity();
            }
          }
          
        } else {
          if (form.contains('submissionDate')) {
            form.removeControl('submissionDate');
          }
        }

        if (category === existingCategory)
          return;
        this.onCategorySelectedChange(category, existingCategory);
      });

    form
      .get('fkCompanyId')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((companyId) => {
        let company = this.companies.find((e) => e?.id === companyId);
        if (!company) {
          this.selectedCompany = null;
          form.get('fkOwnerId').patchValue(null);
        } else {
          this.selectedCompany = company;
          form.get('fkOwnerId').patchValue(company.id as any);

          if (form.get('companyType').value === EblankoCompanyType.User && company) {
            form.get('businessSubject').patchValue(company.name as any);
            form.get('businessSubjectNpwp').patchValue(company.npwp as any);
          }
        }
      });

    // listen to companyType changes
    form
      .get('companyType')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((companyType) => {
        this.onCompanyTypeChanges(companyType);
      });

    return form;
  }

  getEnabledCategories(category: number): EblankoCategory[] {
    let enabledCategories: EblankoCategory[] = [];
    (category & EblankoCategory.JasaAlat) && enabledCategories.push(EblankoCategory.JasaAlat);
    (category & EblankoCategory.JasaBarang) && enabledCategories.push(EblankoCategory.JasaBarang);
    (category & EblankoCategory.JasaKapal) && enabledCategories.push(EblankoCategory.JasaKapal);
    (category & EblankoCategory.JasaKenavigasianUangRambu) && enabledCategories.push(EblankoCategory.JasaKenavigasianUangRambu);
    (category & EblankoCategory.JasaKenavigasianVesselTrafficService) && enabledCategories.push(EblankoCategory.JasaKenavigasianVesselTrafficService);
    (category & EblankoCategory.JasaKepelabuhananLainnya) && enabledCategories.push(EblankoCategory.JasaKepelabuhananLainnya);
    (category & EblankoCategory.JasaKonsesi) && enabledCategories.push(EblankoCategory.JasaKonsesi);
    (category & EblankoCategory.JasaPerkapalanDanKepelautan) && enabledCategories.push(EblankoCategory.JasaPerkapalanDanKepelautan);
    (category & EblankoCategory.JasaBongkarMuat) && enabledCategories.push(EblankoCategory.JasaBongkarMuat);
    (category & EblankoCategory.JasaMasterKabel) && enabledCategories.push(EblankoCategory.JasaMasterKabel);
    (category & EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal) && enabledCategories.push(EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal);
    (category & EblankoCategory.Global) && enabledCategories.push(EblankoCategory.Global);
    (category & EblankoCategory.JasaPenggunaanPerairan) && enabledCategories.push(EblankoCategory.JasaPenggunaanPerairan);
    return enabledCategories;
  }

  getCategory(categories: EblankoCategory[]): number {
    let category: number = 0;
    categories.forEach(c => {
      category |= c;
    });
    return category;
  }

  removeCategoryFromForm(category: EblankoCategory): void {
    this.eblankoForm.get('categories').patchValue(
      this.eblankoForm.get('categories').value.filter((c: EblankoCategory) => c !== category),
      { emitEvent: false }
    );
  }

  removeAllCategoryFromFormExceptTheCategory(categoryToKeep: EblankoCategory): void {
    this.eblankoForm.get('categories').patchValue(
      this.eblankoForm.get('categories').value.filter((c: EblankoCategory) => c === categoryToKeep),
      { emitEvent: false }
    );
  }

  onCategorySelectedChange(category: number, existingCategory: number): void {

    if ((category & EblankoCategory.JasaAlat)
      && (category !== EblankoCategory.JasaAlat)) {
      this.notificationService.error(null, 'Jasa Alat tidak bisa disatukan dengan kategori lain.');

      if (existingCategory == EblankoCategory.JasaAlat) {
        this.removeAllCategoryFromFormExceptTheCategory(EblankoCategory.JasaAlat);
      } else {
        this.removeCategoryFromForm(EblankoCategory.JasaAlat);
      }

      return;
    }

    if ((category & EblankoCategory.JasaKonsesi)
      && (category !== EblankoCategory.JasaKonsesi)) {
      this.notificationService.error(null, 'Jasa Konsesi tidak bisa disatukan dengan kategori lain.');

      if (existingCategory == EblankoCategory.JasaKonsesi) {
        this.removeAllCategoryFromFormExceptTheCategory(EblankoCategory.JasaKonsesi);
      } else {
        this.removeCategoryFromForm(EblankoCategory.JasaKonsesi);
      }

      return;
    }

    if ((category & EblankoCategory.JasaBongkarMuat)
      && (category !== EblankoCategory.JasaBongkarMuat)) {
      this.notificationService.error(null, 'Jasa Bongkar Muat 1% tidak bisa disatukan dengan kategori lain.');

      if (existingCategory == EblankoCategory.JasaBongkarMuat) {
        this.removeAllCategoryFromFormExceptTheCategory(EblankoCategory.JasaBongkarMuat);
      } else {
        this.removeCategoryFromForm(EblankoCategory.JasaBongkarMuat);
      }

      return;
    }

    if ((category & EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal)
      && (category !== EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal)) {
      this.notificationService.error(null, 'Kontribusi Pelayanan Jasa Pemanduan dan Penundaan Kapal tidak bisa disatukan dengan kategori lain.');

      if (existingCategory == EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal) {
        this.removeAllCategoryFromFormExceptTheCategory(EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal);
      } else {
        this.removeCategoryFromForm(EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal);
      }

      return;
    }

    if ((category & EblankoCategory.Global)
      && (category !== EblankoCategory.Global)) {
      this.notificationService.error(null, 'Jasa Parkir tidak bisa disatukan dengan kategori lain.');

      if (existingCategory == EblankoCategory.Global) {
        this.removeAllCategoryFromFormExceptTheCategory(EblankoCategory.Global);
      } else {
        this.removeCategoryFromForm(EblankoCategory.Global);
      }

      return;
    }

    if ((category & EblankoCategory.JasaPenggunaanPerairan)
      && (category !== EblankoCategory.JasaPenggunaanPerairan)) {
      this.notificationService.error(null, 'Jasa Penggunaan Perairan tidak bisa disatukan dengan kategori lain.');

      if (existingCategory == EblankoCategory.JasaPenggunaanPerairan) {
        this.removeAllCategoryFromFormExceptTheCategory(EblankoCategory.JasaPenggunaanPerairan);
      } else {
        this.removeCategoryFromForm(EblankoCategory.JasaPenggunaanPerairan);
      }

      return;
    }

    this.eblankoForm.get('category').patchValue(category);

  }

  hasSubmissionDateRequired(categories): boolean {
    return (categories & EblankoCategory.JasaKapal) > 0 ||
      (categories & EblankoCategory.JasaKenavigasianUangRambu) > 0 ||
      (categories & EblankoCategory.JasaKenavigasianVesselTrafficService) > 0 ||
      (categories & EblankoCategory.JasaPerkapalanDanKepelautan) > 0 ||
      (categories & EblankoCategory.Global) > 0 ||
      (categories & EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal) > 0;
  }

  onCompanyTypeChanges(newCompanyType: EblankoCompanyType) {
    const fkCompanyId = 'fkCompanyId';
    const fkOwnerId = 'fkOwnerId';
    const businessSubject = 'businessSubject';
    const businessSubjectNpwp = 'businessSubjectNpwp';

    if (newCompanyType === EblankoCompanyType.User) {
      this.eblankoForm.get(fkCompanyId).enable({ emitEvent: false });
      this.eblankoForm.get(fkOwnerId).enable({ emitEvent: false });

      // prefill business subject and npwp
      if (this.selectedCompany) {
        this.eblankoForm.get(businessSubject).patchValue(this.selectedCompany.name);
        this.eblankoForm.get(businessSubjectNpwp).patchValue(this.selectedCompany.npwp);
      }

      // remove pattern validators on business subject npwp
      this.eblankoForm.get(businessSubjectNpwp).setValidators([Validators.required]);
    } else {
      this.eblankoForm.get(fkCompanyId).disable({ emitEvent: false });
      this.eblankoForm.get(fkOwnerId).disable({ emitEvent: false });
      this.eblankoForm.get(businessSubjectNpwp).setValidators([Validators.required, Validators.pattern(/^\d{16}$/)]);
    }

    // update validators
    this.eblankoForm.updateValueAndValidity();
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
        this.eblankoForm.get('fkCompanyId').patchValue(company.id);
      });
  }

  onSearchCompany(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.companySearch$.next(keywords);
  }

  setupUploadConfigurations(documents: any[]): void {
    this.uploadConfigurations = getEblankoConfigurations(
      this.permitService,
      documents,
      [
        EblankoDocumentType.DokumenPendukung
      ]
    );
  }

  back(): void {
    // check if back location is current location
    if (this.location.path() === '/layanan/eblanko/create') {
      this.router.navigateByUrl('/layanan/eblanko');
      return;
    }

    this.location.back();
  }

  onSubmit(): void {
    console.log('debug', this.eblankoForm);
    if (!this.eblankoForm.valid) {
      validateAllFormFields(this.eblankoForm);

      return;
    }

    this.isSubmitting = true;
    const { ...rest } = this.eblankoForm.value;

    this.permitService.createOrUpdateAsync(this.eblankoForm.value).subscribe({
      next: (result) => {
        this.notificationService.success(null, 'Penyimpanan berhasil.');
        this.eblankoForm.get('id').patchValue(result);
        this.isSubmitting = false;

        if (!this.redirectFromTask) {
          this.router.navigateByUrl('/layanan/eblanko');
          return;
        }

        if (this.redirectFromTask === EblankoTask.OperatorVerification) {
          this.router.navigateByUrl('/layanan/eblanko/operator-approval');
          return;
        }

        if (this.redirectFromTask === EblankoTask.TreasurerApproval) {
          this.router.navigateByUrl('/layanan/eblanko/treasurer-approval');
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
            isActive: true,
            keywords: keywords,
          })
          .subscribe((portAuthorities) => {
            this.portAuthorities = portAuthorities;
          });
      });
  }

  onPaymentDetailChange(paymentDetails: PaymentDetail[]): void {
    const paymentObj: Payment = generatePaymentFromPaymentDetails(paymentDetails);

    this.eblankoForm.get('payment').patchValue(paymentDetails.length ? paymentObj : null);
    this.eblankoForm.get('paymentDetails').patchValue(paymentDetails);
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<any>,
  ): void {
    const id = this.f.id.value;

    documentUpload<EblankoDocument, EblankoDocumentType>(
      this.eblankoForm,
      document,
      config,
      id ?? 0,
    );
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<EblankoDocument>(this.eblankoForm, upload);
  }

  setSatkerValue(fkSatuanKerjaId: string) {
    if (!fkSatuanKerjaId) return;

    // fetch satker
    this.currentUserSatkerLoading = true;
    this.satuanKerjaService.getAsync(fkSatuanKerjaId).subscribe((satker) => {
      this.currentUserSatker = satker;
      const { id } = satker;
      this.portAuthorities = [satker];
      this.f.fkSatuanKerjaId.patchValue(id);
      this.currentUserSatkerLoading = false;
    });
  }

  allowNumbersOnly(event: KeyboardEvent): boolean {
    const charCode = event.charCode || event.keyCode;
    // Allow only numbers (48-57 are char codes for digits 0-9)
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return false;
    }
    return true;
  }
}
