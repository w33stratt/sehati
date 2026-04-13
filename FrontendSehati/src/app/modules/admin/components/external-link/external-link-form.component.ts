
import { Location } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { EnvironmentService } from '@app/core/services/environment.service';
import { ExternalLinkService } from '@app/core/services/portal/externalLink.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzUploadXHRArgs } from "ng-zorro-antd/upload";
import { Subject, Subscription } from 'rxjs';

@Component({
  selector: 'app-external-link-form',
  templateUrl: './external-link-form.component.html',
  styleUrl: './external-link-form.component.less'
})
export class ExternalLinkFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  externalLinkForm: FormGroup;

  serverUrl: string;
  isSubmitting: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private environmentService: EnvironmentService,
    private externalLinkService: ExternalLinkService,
    private sharedService: SharedService,
    private location: Location,
    private notification: NzNotificationService

  ) {
    this.externalLinkForm = this.createExternalLinkForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Layanan Lainnya');
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;

    let externalLinkId = parseInt(this.route.snapshot.params['externalLinkId']);
    externalLinkId && this.externalLinkService
      .getAsync(externalLinkId)
      .subscribe(externalLink => {
        this.externalLinkForm.patchValue(externalLink);
      });

  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
  }

  get f() { return this.externalLinkForm.controls; }

  createExternalLinkForm(formBuilder: FormBuilder) {
    let form = formBuilder.group({
      id: [0, []],
      name: [null, [Validators.required]],
      description: [null, []],
      url: [null, [Validators.required]],
      isPublished: [false, [Validators.required]],
      order: [0, [Validators.required]],
      image: [null, []],
      fkImageId: [null, []],
    });

    form.controls.image.disable();

    return form;
  }


  onSubmit(): void {
    validateAllFormFields(this.externalLinkForm)
    if (this.externalLinkForm.invalid) { return; }

    this.isSubmitting = true;
    this.externalLinkService
      .createOrUpdateAsync(this.externalLinkForm.value)
      .subscribe({
        next: result => {
          this.notification.success(null, 'Penyimpanan Berhasil.');
          this.externalLinkForm.controls.id.patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/external-link');
        },
        error: error => {
          let message = error.error?.detail || 'Penyimpanan Gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  uploadImage = (item: NzUploadXHRArgs): Subscription => {
    let formData = new FormData();
    formData.append('file', item.file as any);

    return this.externalLinkService
      .uploadImageAsync(formData)
      .subscribe({
        next: result => {
          this.externalLinkForm.controls.image.patchValue(result);
          this.externalLinkForm.controls.fkImageId.patchValue(result.id);
          this.notification.success(null, 'Unggah foto berhasil.');

        },
        error: error => {
          let message = error.error?.detail || 'Unggah foto gagal.';
          this.notification.error(null, message);
        }
      });
  }

  back(): void {
    this.location.back();
  }
}
