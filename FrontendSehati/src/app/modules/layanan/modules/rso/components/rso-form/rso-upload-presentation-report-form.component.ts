import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { RsoDocumentType } from '@app/core/models/gen/rsoDocumentType';
import { RsoUploadPresentationReportDto } from '@app/core/models/gen/rsoUploadPresentationReportDto';
import { RsoService } from '@app/core/services/sehati/rso.service';
import { getRsoConfigurations } from '@app/modules/layanan/configs/rso/rso.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-rso-upload-presentation-report-form',
  templateUrl: './rso-upload-presentation-report-form.component.html',
  styleUrls: ['./rso-upload-presentation-report-form.component.less']
})
export class RsoUploadPresentationReportFormComponent implements OnInit, OnDestroy {
  @Input() permitId: number;
  @Output() uploadPresentationReport: EventEmitter<RsoUploadPresentationReportDto> = new EventEmitter<RsoUploadPresentationReportDto>();

  destroyed$: Subject<void> = new Subject();

  uploadPresentationReportForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<RsoDocumentType>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private permitService: RsoService,
  ) { }

  ngOnInit(): void {
    this.uploadPresentationReportForm = this.createUploadPresentationReportForm(this.formBuilder);
    this.permitId && this.fetch(this.permitId);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.uploadPresentationReportForm.controls; }

  createUploadPresentationReportForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      document: [null, [Validators.required]],
    });
  }

  fetch(permitId: number): void {
    this.permitService
      .getAsync(permitId, { queryType: 'task' })
      .subscribe(entity => {
        let documentTypes: RsoDocumentType[] = [RsoDocumentType.BeritaAcaraHasilPresentasiCompanyProfile];
        this.documentConfigs = getRsoConfigurations(this.permitService, entity.documents, documentTypes);
        this.uploadPresentationReportForm.patchValue({
          document: entity.documents.find(e => e.type === RsoDocumentType.BeritaAcaraHasilPresentasiCompanyProfile),
        });
      });
  }

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<RsoDocumentType>): void {
    this.uploadPresentationReportForm.patchValue({
      document: {
        id: 0,
        type: config.documentType,
        fkEntityId: this.permitId,
        ...document
      }
    });
  }

  onSubmit(): void {
    validateAllFormFields(this.uploadPresentationReportForm);
    if (this.uploadPresentationReportForm.invalid)
      return;

    this.uploadPresentationReport.emit(this.uploadPresentationReportForm.value);
  }

  onCancel(): void {
    this.uploadPresentationReport.emit(null);
  }
}