import { Location } from '@angular/common';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { SalvageDocument } from '@app/core/models/gen/salvageDocument';
import { SalvageDocumentType } from '@app/core/models/gen/salvageDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { SharedService } from '@app/core/services/shared.service';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { Subject } from 'rxjs';
import { Salvage } from '@app/core/models/gen/salvage';
import { SalvageService } from '@app/core/services/sehati/salvage.service';
import { documentValidator } from '@app/core/validators/document.validator';
import { getSalvageDocumentConfigurations } from '@app/modules/layanan/configs/kplp/salvage-document.config';
import { SalvageCoordinate } from '@app/core/models/gen/salvageCoordinate';
import { ArrayValidators } from '@app/core/validators/array.validators';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

@Component({
  selector: 'app-salvage-evaluator-form',
  templateUrl: './salvage-evaluator-form.component.html',
  styleUrl: './salvage-evaluator-form.component.less',
})
export class SalvageEvaluatorFormComponent implements OnInit, OnDestroy {
  @Input() salvageId: number;
  @Input() data: Salvage;
  @Input() evaluatorForm: FormGroup;
  @Input() isSubmitting: boolean;
  @Output() onSave: EventEmitter<Salvage> = new EventEmitter<Salvage>();
  destroyed$: Subject<void> = new Subject();

  uploadConfigurations: DocumentUploadConfiguration<SalvageDocumentType>[] = [];

  constructor(
    private location: Location,
    private formBuilder: FormBuilder,
    private salvageService: SalvageService,
    private sharedService: SharedService,
  ) {
    this.evaluatorForm = this.createEvaluatorForm(this.formBuilder);
  }

  ngOnInit(): void {
    if (this.salvageId) {
      this.fetchDetailSalvage(this.salvageId);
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
      activityImplementation: [null, [Validators.required]],
      activityObject: [null, [Validators.required]],
      coordinates: [[], [ArrayValidators.minLength(1)]],
      documents: [[], [documentValidator<SalvageDocumentType>([])]],
    });

    return form;
  }

  fetchDetailSalvage(id: number): void {
    this.salvageService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
      const { activityImplementation, activityObject, coordinates, documents, ...rest } = entity;

      this.evaluatorForm.patchValue({
        ...rest,
        activityImplementation: activityImplementation || '',
        activityObject: activityObject || '',
        coordinates: coordinates || [],
        documents: documents || [],
      });

      this.data = entity;
      this.setupUploadConfigurations(entity.documents);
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

    const { activityImplementation, activityObject, coordinates, documents } =
      this.evaluatorForm.value;

    const customPayload: Salvage = {
      id: this.data?.id,
      activityImplementation,
      activityObject,
      coordinates,
      documents,
    };

    this.onSave.emit(customPayload);
  }

  onCoordinatesChange(data: SalvageCoordinate[]): void {
    this.evaluatorForm.patchValue({
      coordinates: data,
    });
  }

  setupUploadConfigurations(documents: SalvageDocument[]): void {
    this.uploadConfigurations = getSalvageDocumentConfigurations(this.salvageService, documents, [
      SalvageDocumentType.Lainnya,
    ]);
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<SalvageDocumentType>,
  ): void {
    const id = this.salvageId;

    documentUpload<SalvageDocument, SalvageDocumentType>(
      this.evaluatorForm,
      document,
      config,
      id ?? null,
    );
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<SalvageDocument>(this.evaluatorForm, upload);
  }
}
