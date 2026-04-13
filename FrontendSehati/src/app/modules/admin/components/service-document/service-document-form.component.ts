import {Component, OnDestroy, OnInit} from '@angular/core';
import {Subject, Subscription} from "rxjs";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import {Location} from "@angular/common";
import {NzNotificationService} from "ng-zorro-antd/notification";
import { saveAs } from "file-saver";
import {SharedService} from "@app/core/services/shared.service";
import {EnvironmentService} from "@app/core/services/environment.service";
import {NzUploadXHRArgs} from "ng-zorro-antd/upload";
import {UploadType} from "@app/core/models/gen/uploadType";
import {Upload} from "@app/core/models/gen/upload";
import {validateAllFormFields} from "@app/core/helpers/form";
import {ServiceDocumentService} from "@app/core/services/portal/serviceDocument.service";
import {ServiceService} from "@app/core/services/portal/service.service";
import {Service} from "@app/core/models/gen/service";

@Component({
  selector: 'app-service-document-form',
  templateUrl: './service-document-form.component.html',
  styleUrl: './service-document-form.component.less'
})
export class ServiceDocumentFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  serviceDocumentForm: FormGroup;
  isSubmitting: boolean = false;

  servicePortalUrl: string;

  service: Service;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private serviceDocumentService: ServiceDocumentService,
    private sharedService: SharedService,
    private environmentService: EnvironmentService,
    private serviceService: ServiceService,
  ) {
  }

  ngOnInit(): void {
    this.serviceDocumentForm = this.createTutorialForm(this.formBuilder);
    this.servicePortalUrl = this.environmentService.getEnvironment().servicePortalUrl;

    let serviceId = parseInt(this.route.snapshot.params['serviceId']);
    serviceId && this.serviceService
      .getAsync(serviceId)
      .subscribe(service => {
        this.sharedService.setTitle(`Form Dokumen Persyaratan - ${service.name}`);

        this.service = service;
      });

    let documentId = parseInt(this.route.snapshot.params['documentId']);
    documentId && this.serviceDocumentService
      .getAsync(documentId)
      .subscribe(serviceDocument => {
        this.serviceDocumentForm.patchValue(serviceDocument);
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.serviceDocumentForm.controls; }

  createTutorialForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      title: [null, [Validators.required]],
      uploadDate: [new Date(), [Validators.required]],
      document: [null],
      fkDocumentId: [null, [Validators.required]],
      fkServiceId: [null, [Validators.required]],
    });

    form.controls['document'].disable();
    return form;
  }

  uploadServiceDocument = (item: NzUploadXHRArgs): Subscription => {
    let formData = new FormData();
    formData.append('type', UploadType.Document.toString());
    formData.append('file', item.file as any);

    return this.serviceDocumentService
      .upload(formData)
      .subscribe({
        next: (result) => {
          this.serviceDocumentForm.controls.document.patchValue(result);
          this.serviceDocumentForm.controls.fkDocumentId.patchValue(result.id);
          this.notification.success(null, "Unggah Dokumen Persyaratan berhasil.");
        },
        error: (error) => {
          let message = error.error?.detail || 'Unggah Dokumen Persyaratan gagal.';
          this.notification.error(null, message);
        }
      });
  }

  downloadServiceDocument(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.serviceDocumentService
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

  onSubmit(): void {
    if (this.service)
      this.f['fkServiceId'].setValue(this.service.id);

    validateAllFormFields(this.serviceDocumentForm);
    if (this.serviceDocumentForm.invalid) { return; }

    this.isSubmitting = true;
    this.serviceDocumentService.createOrUpdateAsync(this.serviceDocumentForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.serviceDocumentForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl(`/admin/service/${this.service.id}/documents`);
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  back(): void {
    this.location.back();
  }
}
