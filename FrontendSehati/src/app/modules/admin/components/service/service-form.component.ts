import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { SatuanKerja } from "@app/core/models/gen/satuanKerja";
import { ServiceCategory } from "@app/core/models/gen/serviceCategory";
import { Upload } from '@app/core/models/gen/upload';
import { UploadType } from '@app/core/models/gen/uploadType';
import { Query } from "@app/core/models/query";
import { ServiceService } from "@app/core/services/portal/service.service";
import { ServiceCategoryService } from "@app/core/services/portal/serviceCategory.service";
import { SatuanKerjaService } from "@app/core/services/sehati/satuanKerja.service";
import { SharedService } from "@app/core/services/shared.service";
import { EditorComponent } from "@tinymce/tinymce-angular";
import { saveAs } from "file-saver";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzUploadXHRArgs } from 'ng-zorro-antd/upload';
import { debounceTime, ReplaySubject, Subject, Subscription, takeUntil } from "rxjs";

@Component({
  selector: 'app-service-form',
  templateUrl: './service-form.component.html',
  styleUrl: './service-form.component.less'
})
export class ServiceFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  serviceCategorySearch$: ReplaySubject<string> = new ReplaySubject(1);
  satuanKerjaSearch$: ReplaySubject<string> = new ReplaySubject(1);

  serviceCategorys: ServiceCategory[];
  satuanKerjas: SatuanKerja[];

  serviceForm: FormGroup;
  isSubmitting: boolean = false;

  initEditor: EditorComponent['init'] = {
    plugins: [
      'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
      'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
      'insertdatetime', 'media', 'table', 'help', 'wordcount'
    ],
    toolbar: 'undo redo | blocks | ' +
      'bold italic backcolor | alignleft aligncenter ' +
      'alignright alignjustify | bullist numlist outdent indent | ' +
      'removeformat | help',
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private serviceService: ServiceService,
    private sharedService: SharedService,
    private serviceCategoryService: ServiceCategoryService,
    private satuanKerjaService: SatuanKerjaService
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Layanan');
    this.serviceForm = this.createServiceForm(this.formBuilder);

    this.fetchSatuanKerja();
    this.fetchServiceCategory();

    let serviceId = parseInt(this.route.snapshot.params['serviceId']);
    serviceId && this.serviceService
      .getAsync(serviceId)
      .subscribe(service => {
        this.serviceForm.patchValue(service);
      });

    this.setupSatuanKerjaSearch();
    this.setupServiceCategorySearch();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.serviceForm.controls; }

  createServiceForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      name: [null, [Validators.required]],
      description: [null, [Validators.required]],
      url: [null, [Validators.required]],
      isPublished: [null, [Validators.required]],
      order: [0, [Validators.required]],
      fkSatuanKerjaId: [null, [Validators.required]],
      fkServiceCategoryId: [null, [Validators.required]],
      icon: [null, [Validators.required]],
      fkIconId: [null, [Validators.required]],
    });

    form.controls['icon'].disable();
    
    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.serviceForm);
    if (this.serviceForm.invalid) { return; }

    this.isSubmitting = true;
    this.serviceService.createOrUpdateAsync(this.serviceForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.serviceForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/service');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }
  
  onSearchServiceCategory(keywords: string): void {
    this.serviceCategorySearch$.next(keywords);
  }

  fetchServiceCategory(keywords: string = null) {
    let query: Query = {};
    if (keywords)
      query.keywords = keywords;

    this.serviceCategoryService
      .getAllAsync(query)
      .subscribe(models => {
        this.serviceCategorys = models;
      });
  }

  fetchSatuanKerja(keywords: string = null) {
    let query: Query = {};
    if (keywords)
      query.keywords = keywords;

    this.satuanKerjaService
      .getAllAsync(query)
      .subscribe(models => {
        this.satuanKerjas = models;
      });
  }

  setupServiceCategorySearch(): void {
    this.serviceCategorySearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(keywords => {
        this.fetchServiceCategory(keywords)
      });
  }

  onSearchSatuanKerja(keywords: string): void {
    this.satuanKerjaSearch$.next(keywords);
  }

  setupSatuanKerjaSearch(): void {
    this.satuanKerjaSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(keywords => {
        this.fetchSatuanKerja(keywords)
      });
  }

  uploadServiceIcon = (item: NzUploadXHRArgs): Subscription => {
    let formData = new FormData();
    formData.append('type', UploadType.Image.toString());
    formData.append('file', item.file as any);

    return this.serviceService
      .upload(formData)
      .subscribe({
        next: (result) => {
          this.serviceForm.controls.icon.patchValue(result);
          this.serviceForm.controls.fkIconId.patchValue(result.id);
          this.notification.success(null, "Unggah Icon Kategori Persyaratan berhasil.");
        },
        error: (error) => {
          let message = error.error?.detail || 'Unggah Icon Kategori Persyaratan gagal.';
          this.notification.error(null, message);
        }
      });
  }

  downloadServiceIcon(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.serviceService
      .download(urlParts[0], urlParts[1], null)
      .subscribe({
        next: (res) => {
          saveAs(res, upload.name);
        },
        error: (error) => {
          let message = error.error?.detail || 'Unduh gagal.';
          this.notification.error(null, message);
        }
      });
  }

  back(): void {
    this.location.back();
  }
}
