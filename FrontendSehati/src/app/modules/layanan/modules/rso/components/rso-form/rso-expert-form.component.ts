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
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { RsoDocument } from '@app/core/models/gen/rsoDocument';
import { RsoDocumentType } from '@app/core/models/gen/rsoDocumentType';
import { RsoExpert } from '@app/core/models/gen/rsoExpert';
import { RsoExpertDocument } from '@app/core/models/gen/rsoExpertDocument';
import { RsoExpertTypes } from '@app/core/models/gen/rsoExpertTypes';
import { Upload } from '@app/core/models/gen/upload';
import { RsoService } from '@app/core/services/sehati/rso.service';
import { documentValidator } from '@app/core/validators/document.validator';
import { getRsoExpertConfigurations } from '@app/modules/layanan/configs/rso/rso.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { documentUpload, documentUploadRemove } from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { saveAs } from 'file-saver';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzUploadFile } from 'ng-zorro-antd/upload';
import { Subject } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-rso-expert-form',
  templateUrl: './rso-expert-form.component.html',
  styleUrls: ['./rso-expert-form.component.less'],
})
export class RsoExpertFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() expert: RsoExpert;
  @Output() expertSave: EventEmitter<RsoExpert> = new EventEmitter();

  expertForm: FormGroup;

  RsoExpertTypes = RsoExpertTypes;

  fileList: NzUploadFile[] = [];

  documents: RsoDocumentType[] = [
    RsoDocumentType.SertifikatTenagaAhli,
    RsoDocumentType.SuratPernyataanTenagaAhli,
    RsoDocumentType.KtpTenagaAhli,
    RsoDocumentType.JaminanSosialTenagaAhli,
  ];
  uploadConfigurations: DocumentUploadConfiguration<any>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private permitService: RsoService
  ) { }

  ngOnInit(): void {
    this.expertForm = this.createExpertForm(this.formBuilder);
    this.expert && this.expertForm.patchValue(this.expert);
    this.setupUploadConfigurations(this.expert?.documents || this.documents);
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
      type: [RsoExpertTypes.Keamanan, [Validators.required]],
      documents: [[], [documentValidator<any>(
        [
          RsoDocumentType.SertifikatTenagaAhli,
          RsoDocumentType.SuratPernyataanTenagaAhli,
          RsoDocumentType.KtpTenagaAhli,
          RsoDocumentType.JaminanSosialTenagaAhli,
        ]
      )]],
    });

    return form;
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<any>
  ): void {
    documentUpload<RsoExpertDocument, RsoDocumentType>(
      this.expertForm,
      document,
      config
    );
  }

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

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<RsoDocument>(this.expertForm, upload);
  }

  onDocumentAdd(config: DocumentUploadConfiguration<RsoDocumentType>): void {
    let lastConfigIndex = this.uploadConfigurations
      .map((e) => e.documentType)
      .lastIndexOf(config.documentType);
    let newConfig = {
      ...config,
      id: uuidv4(),
      data: null,
      canAdd: false,
      canRemove: true,
    };
    this.uploadConfigurations.splice(lastConfigIndex + 1, 0, newConfig);
  }

  onDocumentRemove(config: DocumentUploadConfiguration<RsoDocumentType>): void {
    if (config.data) {
      let rsoDocumentControl = this.expertForm.get('documents');
      let rsoDocuments: RsoDocument[] = rsoDocumentControl.value;
      rsoDocumentControl.patchValue([
        ...rsoDocuments.filter((e) => e.fkUploadId !== config.data.fkUploadId),
      ]);
    }

    let index = this.uploadConfigurations.findIndex((e) => e.id === config.id);
    this.uploadConfigurations.splice(index, 1);
  }

  setupUploadConfigurations(documents: any[]): void {
    this.uploadConfigurations = getRsoExpertConfigurations(
      this.permitService,
      documents,
      this.documents
    );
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
}
