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
import { ILocation } from '../components/location-list/location-list.component';
import { PembongkaranInstalasiPerairanService } from '@app/core/services/sehati/pembongkaranInstalasiPerairan.service';
import { PembongkaranInstalasiPerairanDocumentType } from '@app/core/models/gen/pembongkaranInstalasiPerairanDocumentType';
import { PembongkaranInstalasiPerairanDocument } from '@app/core/models/gen/pembongkaranInstalasiPerairanDocument';
import { getPembongkaranInstalasiPerairanDocumentConfigurations } from '@app/modules/layanan/configs/kplp/pembongkaran-instalasi-perairan-document.config';
import { PembongkaranInstalasiPerairan } from '@app/core/models/gen/pembongkaranInstalasiPerairan';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

@Component({
  selector: 'app-pembongkaran-instalasi-perairan-evaluator-form',
  templateUrl: './pembongkaran-instalasi-perairan-evaluator-form.component.html',
  styleUrl: './pembongkaran-instalasi-perairan-evaluator-form.component.less',
})
export class PembongkaranInstalasiPerairanEvaluatorFormComponent implements OnInit, OnDestroy {
  @Input() permitId: number;
  @Input() data: PembongkaranInstalasiPerairan;
  @Input() evaluatorForm: FormGroup;
  @Input() isSubmitting: boolean;
  @Output() onSave: EventEmitter<PembongkaranInstalasiPerairan> =
    new EventEmitter<PembongkaranInstalasiPerairan>();
  destroyed$: Subject<void> = new Subject();

  uploadConfigurations: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[] =
    [];

  constructor(
    private location: Location,
    private formBuilder: FormBuilder,
    private permitService: PembongkaranInstalasiPerairanService,
    private sharedService: SharedService,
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
      buildingLocations: [[], [ArrayValidators.minLength(1)]],
      documents: [[], [documentValidator<PembongkaranInstalasiPerairanDocumentType>([])]],
      installationObject: [null, [Validators.required]],
      protections: [[], [ArrayValidators.minLength(1)]],
    });

    return form;
  }

  fetchDetail(id: number): void {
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
    if (this.evaluatorForm.invalid) {
      return;
    }

    const { buildingLocations, documents, installationObject, protections } =
      this.evaluatorForm.value;

    const customPayload: PembongkaranInstalasiPerairan = {
      id: this.data?.id,
      buildingLocations,
      documents,
      installationObject,
      protections: [...protections].map((it: any) => ({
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

  onProtectionsChange(data: string[]): void {
    this.evaluatorForm.patchValue({ protections: data });
  }

  setupUploadConfigurations(documents: PembongkaranInstalasiPerairanDocument[]): void {
    this.uploadConfigurations = getPembongkaranInstalasiPerairanDocumentConfigurations(
      this.permitService,
      documents,
      [PembongkaranInstalasiPerairanDocumentType.Lainnya],
    );
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>,
  ): void {
    const id = this.permitId;

    documentUpload<
      PembongkaranInstalasiPerairanDocument,
      PembongkaranInstalasiPerairanDocumentType
    >(this.evaluatorForm, document, config, id ?? null);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<PembongkaranInstalasiPerairanDocument>(this.evaluatorForm, upload);
  }
}
