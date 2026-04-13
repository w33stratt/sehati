import { Location } from '@angular/common';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { Subject } from 'rxjs';
import { documentValidator } from '@app/core/validators/document.validator';
import { PemanfaatanInstalasiPerairan } from '@app/core/models/gen/pemanfaatanInstalasiPerairan';
import { PemanfaatanInstalasiPerairanDocumentType } from '@app/core/models/gen/pemanfaatanInstalasiPerairanDocumentType';
import { PemanfaatanInstalasiPerairanService } from '@app/core/services/sehati/pemanfaatanInstalasiPerairan.service';
import { PemanfaatanInstalasiPerairanDocument } from '@app/core/models/gen/pemanfaatanInstalasiPerairanDocument';
import { getPemanfaatanInstalasiPerairanDocumentConfigurations } from '@app/modules/layanan/configs/kplp/pemanfaatan-instalasi-perairan-document.config';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

@Component({
  selector: 'app-pemanfaatan-instalasi-perairan-evaluator-form',
  templateUrl: './pemanfaatan-instalasi-perairan-evaluator-form.component.html',
  styleUrl: './pemanfaatan-instalasi-perairan-evaluator-form.component.less',
})
export class PemanfaatanInstalasiPerairanEvaluatorFormComponent implements OnInit, OnDestroy {
  @Input() permitId: number;
  @Input() data: PemanfaatanInstalasiPerairan;
  @Input() evaluatorForm: FormGroup;
  @Input() isSubmitting: boolean;
  @Output() onSave: EventEmitter<PemanfaatanInstalasiPerairan> =
    new EventEmitter<PemanfaatanInstalasiPerairan>();
  destroyed$: Subject<void> = new Subject();

  uploadConfigurations: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>[] =
    [];

  constructor(
    private location: Location,
    private formBuilder: FormBuilder,
    private permitService: PemanfaatanInstalasiPerairanService,
  ) {
    this.evaluatorForm = this.createEvaluatorForm(this.formBuilder);
  }

  ngOnInit(): void {
    if (this.permitId) {
      this.fetchDetail(this.permitId);
    } else {
      this.setupUploadConfigurations([]);
    }
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.evaluatorForm.controls;
  }

  createEvaluatorForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      permitFulfillment: [null, [Validators.required]],
      documents: [[], [documentValidator<PemanfaatanInstalasiPerairanDocumentType>([])]],
      installationObject: [null, [Validators.required]],
      relatedDocNumber: [null, [Validators.required]],
      relatedDocDate: [null, [Validators.required]],
    });

    return form;
  }

  fetchDetail(id: number): void {
    this.permitService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
      const { documents, ...rest } = entity;

      this.evaluatorForm.patchValue({
        ...rest,
        documents,
      });

      this.data = entity;
      this.setupUploadConfigurations(documents);
    });
  }

  onCancel(): void {
    this.onSave.emit(null);
  }

  onSubmit(): void {
    validateAllFormFields(this.evaluatorForm);
    if (this.evaluatorForm.invalid) {
      return;
    }

    const { permitFulfillment, documents, installationObject, relatedDocNumber, relatedDocDate } =
      this.evaluatorForm.value;

    const customPayload: PemanfaatanInstalasiPerairan = {
      id: this.data?.id,
      permitFulfillment,
      documents: [...documents],
      installationObject,
      relatedDocNumber,
      relatedDocDate,
    };

    this.onSave.emit(customPayload);
  }

  setupUploadConfigurations(documents: PemanfaatanInstalasiPerairanDocument[]): void {
    this.uploadConfigurations = getPemanfaatanInstalasiPerairanDocumentConfigurations(
      this.permitService,
      documents,
      [PemanfaatanInstalasiPerairanDocumentType.Lainnya],
    );
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>,
  ): void {
    const id = this.permitId;

    documentUpload<PemanfaatanInstalasiPerairanDocument, PemanfaatanInstalasiPerairanDocumentType>(
      this.evaluatorForm,
      document,
      config,
      id ?? null,
    );
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<PemanfaatanInstalasiPerairanDocument>(this.evaluatorForm, upload);
  }
}
