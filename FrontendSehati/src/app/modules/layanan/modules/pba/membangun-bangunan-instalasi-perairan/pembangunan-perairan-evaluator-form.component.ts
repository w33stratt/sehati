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
import { PembangunanInstalasiPerairan } from '@app/core/models/gen/pembangunanInstalasiPerairan';
import { PembangunanInstalasiPerairanDocumentType } from '@app/core/models/gen/pembangunanInstalasiPerairanDocumentType';
import { PembangunanInstalasiPerairanService } from '@app/core/services/sehati/pembangunanInstalasiPerairan.service';
import { PembangunanInstalasiPerairanDocument } from '@app/core/models/gen/pembangunanInstalasiPerairanDocument';
import { getPembangunanInstalasiPerairanDocumentConfigurations } from '@app/modules/layanan/configs/kplp/izin-membangun-bangunan-instalasi-perairan-document.config';
import { ILocation } from '../components/location-list/location-list.component';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Upload } from '@app/core/models/gen/upload';

@Component({
  selector: 'app-pembangunan-perairan-evaluator-form',
  templateUrl: './pembangunan-perairan-evaluator-form.component.html',
  styleUrl: './pembangunan-perairan-evaluator-form.component.less',
})
export class PembangunanInstalasiPerairanEvaluatorFormComponent implements OnInit, OnDestroy {
  @Input() permitId: number;
  @Input() data: PembangunanInstalasiPerairan;
  @Input() evaluatorForm: FormGroup;
  @Input() isSubmitting: boolean;
  @Output() onSave: EventEmitter<PembangunanInstalasiPerairan> =
    new EventEmitter<PembangunanInstalasiPerairan>();
  destroyed$: Subject<void> = new Subject();

  uploadConfigurations: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[] =
    [];

  constructor(
    private location: Location,
    private formBuilder: FormBuilder,
    private permitService: PembangunanInstalasiPerairanService,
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
      buildFulfillment: [null, [Validators.required]],
      buildingLocations: [[], [ArrayValidators.minLength(1)]],
      documents: [[], [documentValidator<PembangunanInstalasiPerairanDocumentType>([])]],
      installationObject: [null, [Validators.required]],
      installationLocations: [[], [ArrayValidators.minLength(1)]],
      protections: [[], [ArrayValidators.minLength(1)]],
      security: [null, [Validators.required]],
    });

    return form;
  }

  fetchDetailSalvage(id: number): void {
    this.permitService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
      const {
        buildFulfillment,
        buildingLocations,
        documents,
        installationObject,
        installationLocations,
        protections,
        security,
        ...rest
      } = entity;

      this.evaluatorForm.patchValue({
        ...rest,
        buildFulfillment: buildFulfillment || '',
        buildingLocations: buildingLocations || [],
        documents: documents || [],
        installationObject: installationObject || '',
        installationLocations: installationLocations || [],
        protections: protections || [],
        security: security || '',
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

    const {
      buildFulfillment,
      buildingLocations,
      documents,
      installationObject,
      installationLocations,
      protections,
      security,
    } = this.evaluatorForm.value;

    const customPayload: PembangunanInstalasiPerairan = {
      id: this.data?.id,
      buildFulfillment,
      buildingLocations: [...buildingLocations],
      documents,
      installationObject,
      installationLocations: [...installationLocations],
      protections: [...protections],
      security,
    };

    this.onSave.emit(customPayload);
  }

  onChangeBuildingLocation(data: ILocation[]): void {
    this.evaluatorForm.patchValue({
      'buildingLocations': data,
    });
  }

  onChangeInstallationLocation(data: ILocation[]): void {
    this.evaluatorForm.patchValue({
      'installationLocations': data,
    });
  }

  onChangeProtection(data: ILocation[]): void {
    this.evaluatorForm.patchValue({
      'protections': data,
    });
  }

  setupUploadConfigurations(documents: PembangunanInstalasiPerairanDocument[]): void {
    this.uploadConfigurations = getPembangunanInstalasiPerairanDocumentConfigurations(
      this.permitService,
      documents,
      [PembangunanInstalasiPerairanDocumentType.Lainnya],
    );
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>,
  ): void {
    const id = this.permitId;

    documentUpload<PembangunanInstalasiPerairanDocument, PembangunanInstalasiPerairanDocumentType>(
      this.evaluatorForm,
      document,
      config,
      id ?? null,
    );
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<PembangunanInstalasiPerairanDocument>(this.evaluatorForm, upload);
  }
}
