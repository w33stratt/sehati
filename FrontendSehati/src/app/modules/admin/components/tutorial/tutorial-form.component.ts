import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { Upload } from "@app/core/models/gen/upload";
import { UploadType } from "@app/core/models/gen/uploadType";
import { EnvironmentService } from "@app/core/services/environment.service";
import { TutorialService } from "@app/core/services/portal/tutorial.service";
import { SharedService } from "@app/core/services/shared.service";
import { saveAs } from "file-saver";
import { findKey } from "lodash-es";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzUploadFile, NzUploadXHRArgs } from "ng-zorro-antd/upload";
import { Subject, Subscription } from "rxjs";

@Component({
  selector: 'app-tutorial-form',
  templateUrl: './tutorial-form.component.html',
  styleUrl: './tutorial-form.component.less'
})
export class TutorialFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  tutorialForm: FormGroup;
  isSubmitting: boolean = false;
  
  videoFileList: NzUploadFile[];
  thumbnailFileList: NzUploadFile[];
  servicePortalUrl: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private tutorialService: TutorialService,
    private sharedService: SharedService,
    private environmentService: EnvironmentService,
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Video Tutorial');
    this.tutorialForm = this.createTutorialForm(this.formBuilder);
    this.servicePortalUrl = this.environmentService.getEnvironment().servicePortalUrl;

    let tutorialId = parseInt(this.route.snapshot.params['tutorialId']);
    tutorialId && this.tutorialService
      .getAsync(tutorialId)
      .subscribe(tutorial => {
        this.tutorialForm.patchValue(tutorial);
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.tutorialForm.controls; }

  createTutorialForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      name: [null, [Validators.required]],
      order: [null, [Validators.required]],
      isPublished: [false, [Validators.required]],
      thumbnail: [null, []],      
      fkThumbnailId: [null, [Validators.required]],
      video: [null],
      fkVideoId: [null, [Validators.required]],
    });

    form.controls['video'].disable();
    form.controls['thumbnail'].disable();

    return form;
  }

  uploadVideoThumbnail = (item: NzUploadXHRArgs): Subscription => {
    let formData = new FormData();
    formData.append('type', UploadType.Image.toString());
    formData.append('file', item.file as any);

    return this.tutorialService
      .upload(formData)
      .subscribe({
        next: (result) => {
          this.tutorialForm.controls.thumbnail.patchValue(result);
          this.tutorialForm.controls.fkThumbnailId.patchValue(result.id);     
          this.thumbnailFileList = null;               
          this.notification.success(null, "Unggah Thumbnail Tutorial berhasil.");
        },
        error: (error) => {
          let message = error.error?.detail || 'Unggah Thumbnail Tutorial gagal.';
          this.notification.error(null, message);
        }
      });
  }

  uploadVideoTutorial = (item: NzUploadXHRArgs): Subscription => {
    let formData = new FormData();
    formData.append('type', UploadType.VideoTutorial.toString());
    formData.append('file', item.file as any);

    return this.tutorialService
      .upload(formData)
      .subscribe({
        next: (result) => {
          this.tutorialForm.controls.video.patchValue(result);
          this.tutorialForm.controls.fkVideoId.patchValue(result.id);    
          this.videoFileList = null;      
          this.notification.success(null, "Unggah Video Tutorial berhasil.");
        },
        error: (error) => {
          let message = error.error?.detail || 'Unggah Video Tutorial gagal.';
          this.notification.error(null, message);
        }
      });
  }

  download(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.tutorialService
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
    validateAllFormFields(this.tutorialForm);
    if (this.tutorialForm.invalid) { return; }

    this.isSubmitting = true;
    this.tutorialService.createOrUpdateAsync(this.tutorialForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.tutorialForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/video-tutorial');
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
