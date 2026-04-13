
import { Location } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { Announcement } from '@app/core/models/gen/announcement';
import { EnvironmentService } from '@app/core/services/environment.service';
import { AnnouncementService } from '@app/core/services/portal/announcement.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzUploadXHRArgs } from "ng-zorro-antd/upload";
import { Subject, Subscription } from 'rxjs';

@Component({
  selector: 'app-announcement-form',
  templateUrl: './announcement-form.component.html',
  styleUrl: './announcement-form.component.less'
})
export class AnnouncementFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  announcementForm: FormGroup;

  serverUrl: string;
  isSubmitting: boolean = false;

  modules = {
    toolbar: [
      ['bold', 'italic', 'underline'],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'indent': '-1' }, { 'indent': '+1' }],
      [{ 'direction': 'rtl' }],
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      [{ 'align': [] }],
      ['clean'],
    ]
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private environmentService: EnvironmentService,
    private announcementService: AnnouncementService,
    private sharedService: SharedService,
    private location: Location,
    private notification: NzNotificationService

  ) {
    this.announcementForm = this.createAnnouncementForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Pengumuman');
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;

    let announcementId = parseInt(this.route.snapshot.params['announcementId']);
    announcementId && this.announcementService
      .getAsync(announcementId)
      .subscribe(announcement => {
        this.announcementForm.patchValue(announcement);
      });

  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
  }

  get f() { return this.announcementForm.controls; }

  createAnnouncementForm(formBuilder: FormBuilder) {
    let form = formBuilder.group({
      id: [0, []],
      title: [null, [Validators.required]],
      description: [null, []],
      startDate: [null, [Validators.required]],
      endDate: [null, [Validators.required]],
      isPublished: [false, [Validators.required]],
      image: [null, []],
      fkImageId: [null, []],
      order: [0, [Validators.required]],
    });

    form.controls.image.disable();

    return form;
  }


  onSubmit(): void {
    validateAllFormFields(this.announcementForm)
    if (this.announcementForm.invalid) { return; }

    this.isSubmitting = true;
    this.announcementService
      .createOrUpdateAsync(this.announcementForm.value)
      .subscribe({
        next: result => {
          this.notification.success(null, 'Penyimpanan Berhasil.');
          this.announcementForm.controls.id.patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/announcement');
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

    return this.announcementService
      .uploadImageAsync(formData)
      .subscribe({
        next: result => {
          this.announcementForm.controls.image.patchValue(result);
          this.announcementForm.controls.fkImageId.patchValue(result.id);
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
