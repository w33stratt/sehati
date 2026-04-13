
import { Location } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { EnvironmentService } from '@app/core/services/environment.service';
import { CarouselService } from '@app/core/services/portal/carousel.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzUploadXHRArgs } from "ng-zorro-antd/upload";
import { Subject, Subscription } from 'rxjs';

@Component({
  selector: 'app-carousel-form',
  templateUrl: './carousel-form.component.html',
  styleUrl: './carousel-form.component.less'
})
export class CarouselFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  carouselForm: FormGroup;
  isSubmitting: boolean = false;

  serverUrl: string;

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
    private carouselService: CarouselService,
    private sharedService: SharedService,
    private location: Location,
    private notification: NzNotificationService

  ) {
    this.carouselForm = this.createCarouselForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Carousel');
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;

    let carouselId = parseInt(this.route.snapshot.params['carouselId']);
    carouselId && this.carouselService
      .getAsync(carouselId)
      .subscribe(carousel => {
        this.carouselForm.patchValue(carousel);
      });

  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
  }

  get f() { return this.carouselForm.controls; }

  createCarouselForm(formBuilder: FormBuilder) {
    let form = formBuilder.group({
      id: [0, []],
      title: [null, [Validators.required]],
      description: [null, []],
      isPublished: [false, [Validators.required]],
      image: [null, []],
      fkImageId: [null, []],
      order: [0, [Validators.required]],
    });

    form.controls.image.disable();

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.carouselForm)
    if (this.carouselForm.invalid) { return; }

    this.isSubmitting = true;
    this.carouselService
      .createOrUpdateAsync(this.carouselForm.value)
      .subscribe({
        next: result => {
          this.notification.success(null, 'Penyimpanan Berhasil.');
          this.carouselForm.controls.id.patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/carousel');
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

    return this.carouselService
      .uploadImageAsync(formData)
      .subscribe({
        next: result => {
          this.carouselForm.controls.image.patchValue(result);
          this.carouselForm.controls.fkImageId.patchValue(result.id);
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
