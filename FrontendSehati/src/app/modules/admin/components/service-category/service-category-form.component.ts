import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { Upload } from "@app/core/models/gen/upload";
import { UploadType } from "@app/core/models/gen/uploadType";
import { ServiceCategoryService } from "@app/core/services/portal/serviceCategory.service";
import { SharedService } from "@app/core/services/shared.service";
import { EditorComponent } from "@tinymce/tinymce-angular";
import { saveAs } from "file-saver";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzUploadXHRArgs } from "ng-zorro-antd/upload";
import { Subject, Subscription } from "rxjs";

@Component({
  selector: 'app-service-category-form',
  templateUrl: './service-category-form.component.html',
  styleUrl: './service-category-form.component.less'
})
export class ServiceCategoryFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  serviceCategoryForm: FormGroup;
  isSubmitting: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private serviceCategoryService: ServiceCategoryService,
    private sharedService: SharedService,
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Kategori Layanan');
    this.serviceCategoryForm = this.createFaqForm(this.formBuilder);

    let serviceCategoryId = parseInt(this.route.snapshot.params['serviceCategoryId']);
    serviceCategoryId && this.serviceCategoryService
      .getAsync(serviceCategoryId)
      .subscribe(serviceCategory => {
        this.serviceCategoryForm.patchValue(serviceCategory);
      });
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.serviceCategoryForm.controls; }

  createFaqForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      name: [null, [Validators.required]],
      description: [null, [Validators.required]],
      isPublished: [null, [Validators.required]],
      order: [0, [Validators.required]],
      icon: [null, [Validators.required]],
      fkIconId: [null, [Validators.required]],
    });

    form.controls['icon'].disable();

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.serviceCategoryForm);
    if (this.serviceCategoryForm.invalid) { return; }

    this.isSubmitting = true;
    this.serviceCategoryService.createOrUpdateAsync(this.serviceCategoryForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.serviceCategoryForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/service-category');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  uploadServiceCategoryIcon = (item: NzUploadXHRArgs): Subscription => {
    let formData = new FormData();
    formData.append('type', UploadType.Image.toString());
    formData.append('file', item.file as any);

    return this.serviceCategoryService
      .upload(formData)
      .subscribe({
        next: (result) => {
          this.serviceCategoryForm.controls.icon.patchValue(result);
          this.serviceCategoryForm.controls.fkIconId.patchValue(result.id);
          this.notification.success(null, "Unggah Icon Kategori Persyaratan berhasil.");
        },
        error: (error) => {
          let message = error.error?.detail || 'Unggah Icon Kategori Persyaratan gagal.';
          this.notification.error(null, message);
        }
      });
  }

  downloadServiceCategoryIcon(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.serviceCategoryService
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
