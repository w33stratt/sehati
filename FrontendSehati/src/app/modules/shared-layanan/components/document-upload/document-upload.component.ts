import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, SimpleChanges, OnChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { Upload } from '@app/core/models/gen/upload';
import { saveAs } from "file-saver";
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzUploadFile, NzUploadXHRArgs } from 'ng-zorro-antd/upload';
import { Observable, Subject, Subscription, debounceTime, of, takeUntil } from 'rxjs';
import { DocumentInfoType, DocumentUploadConfiguration } from './document-upload-configuration';
import { requiredIfValidator } from '@app/core/validators/required-if.validator';

@Component({
  selector: 'app-document-upload',
  templateUrl: './document-upload.component.html',
  styleUrls: ['./document-upload.component.less']
})
export class DocumentUploadComponent implements OnInit, OnDestroy, OnChanges {
  @Input() model: DocumentUploadConfiguration<any>;
  @Input() size: string = 'default';
  @Input() customLabelStyle: { [klass: string]: any } = {};
  @Output() documentUpload: EventEmitter<ILayananDocument> = new EventEmitter<ILayananDocument>();
  @Output() documentAdd: EventEmitter<DocumentUploadConfiguration<any>> = new EventEmitter<DocumentUploadConfiguration<any>>();
  @Output() documentRemove: EventEmitter<DocumentUploadConfiguration<any>> = new EventEmitter<DocumentUploadConfiguration<any>>();
  @Output() documentUploadRemove: EventEmitter<Upload> = new EventEmitter<Upload>();

  destroyed$: Subject<void> = new Subject();

  fileList: NzUploadFile[];
  uploadForm: FormGroup;
  now: Date = new Date();

  DocumentInfoType = DocumentInfoType;

  constructor(
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
  ) {
    this.uploadForm = this.createUploadForm(this.formBuilder);
  }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  ngOnChanges(changes: SimpleChanges): void {
    let model = changes.model.currentValue;
    if (model) {
      changes.model.firstChange && this.setFormListener(this.uploadForm, model);
      model.data && this.uploadForm.patchValue(this.model.data, { emitEvent: false });
    }
  }

  get f() { return this.uploadForm.controls; }

  createUploadForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      number: [null, []],
      date: [null, []],
      expiredDate: [null, []],
      isLifetime: [null, []],
      issuer: [null, []],
      description: [null, []],
      upload: [null, []],
      fkUploadId: [0, []]
    });

    return form;
  }

  setFormListener(form: FormGroup, model: DocumentUploadConfiguration<any>): void {
    (model.infoType & DocumentInfoType.Number) && form.get('number').setValidators([Validators.required]);
    (model.infoType & DocumentInfoType.Date) && form.get('date').setValidators([Validators.required]);
    (model.infoType & DocumentInfoType.Issuer) && form.get('issuer').setValidators([Validators.required]);
    (model.infoType & DocumentInfoType.Description) && form.get('description').setValidators([Validators.required]);

    if (model.infoType & DocumentInfoType.ExpiredDate) {
      form.get('expiredDate').setValidators([requiredIfValidator(() => !form.get('isLifetime').value)]);
      form.get('isLifetime').setValidators([requiredIfValidator(() => form.get('expiredDate').value === null)]);
    }

    form.valueChanges
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((value: ILayananDocument) => {
        value.isLifetime && form.get('expiredDate').patchValue(null, { emitEvent: false });
        value.fkUploadId && this.documentUpload.emit(value);
      });
  }

  beforeUpload = (file: NzUploadFile, fileList: NzUploadFile[]): Observable<boolean> => {
    let isPdf = file.type === 'application/pdf';
    let size = file.size <= 52_428_800;

    if (!isPdf) {
      this.notification.error(null, 'File harus berformat PDF!');
    }

    if (!size) {
      this.notification.error(null, 'Ukuran file maksimal 50MB');
    }

    return of(isPdf);
  }

  uploadDocument = (item: NzUploadXHRArgs): Subscription => {
    let formData = new FormData();
    formData.append('type', this.model.uploadType.toString());
    formData.append('file', item.file as any);
    return this.model
      .uploadFn(formData)
      .subscribe({
        next: (upload) => {
          this.uploadForm.patchValue({ upload: upload, fkUploadId: upload.id });
          this.fileList = [];
          this.notification.success(null, `Unggah ${this.model.title} berhasil`);
        },
        error: (error) => {
          let message = error.error?.detail || `Unggah ${this.model.title} gagal`;
          this.fileList = [];
          this.notification.error(null, message);
        }
      });
  }

  downloadDocument(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.model
      .downloadFn(urlParts[0], urlParts[1], null)
      .subscribe({
        next: (res) => {
          saveAs(res, upload.name);
        },
        error: (error) => {
          let message = error.error?.detail || `Unduh ${this.model.title} gagal`;
          this.notification.error(null, message);
        }
      });
  }

  addDocument(): void {
    this.documentAdd.emit(this.model);
  }

  removeDocument(): void {
    this.documentRemove.emit(this.model);
  }

  deleteUpload(): void {
    let formValue = this.uploadForm.value;
    this.uploadForm.patchValue({ upload: null, fkUploadId: 0 });
    this.documentUploadRemove.emit(formValue.upload);
  }

  disableAfterNowDate = (current: Date): boolean => {
    return current && current > new Date();
  }

  disableBeforeNowDate = (current: Date): boolean => {
    return current && current < new Date();
  }
}