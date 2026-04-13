import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { DjplSeafarer } from '@app/core/models/gen/djplSeafarer';
import { SiukakExpert } from '@app/core/models/gen/siukakExpert';
import { SiukakExpertTypes } from '@app/core/models/gen/siukakExpertTypes';
import { Upload } from '@app/core/models/gen/upload';
import { UploadType } from '@app/core/models/gen/uploadType';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import { saveAs } from 'file-saver';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzUploadFile, NzUploadXHRArgs } from 'ng-zorro-antd/upload';
import { Subject, Subscription, takeUntil } from 'rxjs';

@Component({
  selector: 'app-siukak-expert-form',
  templateUrl: './siukak-expert-form.component.html',
  styleUrls: ['./siukak-expert-form.component.less'],
})
export class SiukakExpertFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() expert: SiukakExpert;
  @Output() expertSave: EventEmitter<SiukakExpert> = new EventEmitter();

  expertForm: FormGroup;

  SiukakExpertTypes = SiukakExpertTypes;

  fileList: NzUploadFile[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private permitService: SiukakService
  ) {}

  ngOnInit(): void {
    this.expertForm = this.createExpertForm(this.formBuilder);
    this.listenToCategoryChanges();
    this.expert && this.expertForm.patchValue(this.expert);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.expertForm.controls;
  }

  createExpertForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, []],
      type: [SiukakExpertTypes.Pelaut, [Validators.required]],
      name: [null, [Validators.required]],
      position: [null, []],
      code: [null, []],
      lastCertificateNumber: [null, [Validators.required]],
      certificateName: [null, []],
      document: [null, [Validators.required]],
      fkDocumentId: [0, [Validators.required]],
    });

    return form;
  }

  listenToCategoryChanges(): void {
    this.f.type.valueChanges.pipe(takeUntil(this.destroyed$)).subscribe(() => {
      this.setFormValidators();
    });
  }

  setFormValidators(): void {
    if (this.f.type.value === SiukakExpertTypes.Pelaut) {
      this.f.certificateName.setValidators([Validators.required]);
      this.f.code.setValidators([Validators.required]);
    } else {
      this.f.certificateName.clearValidators();
      this.f.code.clearValidators();
    }

    this.f.certificateName.updateValueAndValidity();
  }

  uploadDocument = (item: NzUploadXHRArgs): Subscription => {
    let formData = new FormData();
    formData.append('type', UploadType.Document.toString());
    formData.append('file', item.file as any);

    return this.permitService.uploadFileAsync(formData).subscribe({
      next: (upload) => {
        this.expertForm.get('document').patchValue(upload);
        this.expertForm.get('fkDocumentId').patchValue(upload.id);
        this.fileList = [];
        this.notification.success(null, 'Unggah berhasil.');
      },
      error: (error) => {
        let message = error.error?.detail || 'Unggah gagal.';
        this.fileList = [];
        this.notification.error(null, message);
      },
    });
  };

  downloadDocument(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.permitService.downloadAsync(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  onSave(): void {
    validateAllFormFields(this.expertForm);
    if (this.expertForm.invalid) {
      return;
    }

    this.expertSave.emit(this.expertForm.value);
  }

  onCancel(): void {
    this.expertSave.emit(null);
  }

  onSeafarerSelected(seafarer: DjplSeafarer): void {
    this.f.name.patchValue(seafarer.name);
    this.f.code.patchValue(seafarer.code);
    //this.f.certificateName.patchValue(`${seafarer.lastCertificateName} - ${seafarer.lastCertificateSubName}`);
    this.f.certificateName.patchValue(`${seafarer.lastCertificateName}`);
    this.f.lastCertificateNumber.patchValue(seafarer.lastCertificateNumber);
  }

  onTypeChange(): void {
    this.resetForm();
  }

  resetForm(): void {
    this.f.name.reset();
    this.f.position.reset();
    this.f.code.reset();
    this.f.lastCertificateNumber.reset();
    this.f.certificateName.reset();
  }
}
