import { Location } from '@angular/common';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { SharedService } from '@app/core/services/shared.service';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { Subject } from 'rxjs';
import { documentValidator } from '@app/core/validators/document.validator';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { Sutt } from '@app/core/models/gen/sutt';
import { SuttDocumentType } from '@app/core/models/gen/suttDocumentType';
import { SuttService } from '@app/core/services/sehati/sutt.service';
import { SuttDocument } from '@app/core/models/gen/suttDocument';
import { getSuttDocumentConfigurations } from '@app/modules/layanan/configs/kplp/sutt-document.config';
import { ILocation } from '../components/location-list/location-list.component';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

@Component({
  selector: 'app-sutt-evaluator-form',
  templateUrl: './sutt-evaluator-form.component.html',
  styleUrl: './sutt-evaluator-form.component.less',
})
export class SuttEvaluatorFormComponent implements OnInit, OnDestroy {
  @Input() permitId: number;
  @Input() data: Sutt;
  @Input() evaluatorForm: FormGroup;
  @Input() isSubmitting: boolean;
  @Output() onSave: EventEmitter<Sutt> = new EventEmitter<Sutt>();
  destroyed$: Subject<void> = new Subject();

  uploadConfigurations: DocumentUploadConfiguration<SuttDocumentType>[] = [];

  constructor(
    private location: Location,
    private formBuilder: FormBuilder,
    private permitService: SuttService,
    private sharedService: SharedService,
  ) {
    this.evaluatorForm = this.createEvaluatorForm(this.formBuilder);
  }

  ngOnInit(): void {
    if (this.permitId) {
      this.fetchDetailSalvage(this.permitId);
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
      buildingLocations: [[], [ArrayValidators.minLength(1)]],
      buildFulfillment: [null, [Validators.required]],
      documents: [[], [documentValidator<SuttDocumentType>([])]],
      installationObject: [null, [Validators.required]],
      protections: [[], [ArrayValidators.minLength(1)]],
    });

    return form;
  }

  fetchDetailSalvage(id: number): void {
    this.permitService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
      const { documents, protections, ...rest } = entity;

      this.evaluatorForm.patchValue({
        ...rest,
        documents,
        protections: protections?.length ? [...protections].map((it) => it.description) : [],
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
    if (this.evaluatorForm.invalid) return;

    const { protections, ...rest } = this.evaluatorForm.value;

    const customPayload: Sutt = {
      ...rest,
      id: this.data?.id,
      protections: [...protections].map((it) => ({
        description: it,
      })),
    };

    this.onSave.emit(customPayload);
  }

  onChangeBuildingLocation(data: ILocation[]): void {
    this.evaluatorForm.patchValue({
      'buildingLocations': data,
    });
  }

  onProtectionsDescriptionChange(data: string[]): void {
    this.evaluatorForm.patchValue({ protections: data });
  }

  setupUploadConfigurations(documents: SuttDocument[]): void {
    this.uploadConfigurations = getSuttDocumentConfigurations(this.permitService, documents, [
      SuttDocumentType.Lainnya,
    ]);
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<SuttDocumentType>,
  ): void {
    const id = this.permitId;

    documentUpload<SuttDocument, SuttDocumentType>(
      this.evaluatorForm,
      document,
      config,
      id ?? null,
    );
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<SuttDocument>(this.evaluatorForm, upload);
  }
}
