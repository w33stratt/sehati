import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { SiukakAssignAuditDateDto } from '@app/core/models/gen/siukakAssignAuditDateDto';
import { SiukakDocumentType } from '@app/core/models/gen/siukakDocumentType';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import { getSiukakDocumentConfigurations } from '@app/modules/layanan/configs/siukak/siukak-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-siukak-assign-audit-date-form',
  templateUrl: './siukak-assign-audit-date-form.component.html',
  styleUrls: ['./siukak-assign-audit-date-form.component.less']
})
export class SiukakAssignAuditDateFormComponent implements OnInit, OnDestroy {
  @Input() permitId: number;
  @Output() assignAuditDate: EventEmitter<SiukakAssignAuditDateDto> = new EventEmitter<SiukakAssignAuditDateDto>();

  destroyed$: Subject<void> = new Subject();

  assignAuditDateForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<SiukakDocumentType>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private permitService: SiukakService,
  ) { }

  ngOnInit(): void {
    this.assignAuditDateForm = this.createAssignAuditDateForm(this.formBuilder);
    this.permitId && this.fetch(this.permitId);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.assignAuditDateForm.controls; }

  createAssignAuditDateForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      document: [null, [Validators.required]],
      date: [null, [Validators.required]]
    });
  }

  fetch(permitId: number): void {
    this.permitService
      .getAsync(permitId, { queryType: 'task' })
      .subscribe(entity => {
        let documentTypes: SiukakDocumentType[] = [SiukakDocumentType.SuratPerintahTugasEvaluator];
        this.documentConfigs = getSiukakDocumentConfigurations(this.permitService, entity.documents, documentTypes);
        this.assignAuditDateForm.patchValue({
          document: entity.documents.find(e => e.type === SiukakDocumentType.SuratPerintahTugasEvaluator),
          date: entity.auditDate
        });        
      });
  }

  onSubmit(): void {
    validateAllFormFields(this.assignAuditDateForm);
    if (this.assignAuditDateForm.invalid)
      return;

    this.assignAuditDate.emit(this.assignAuditDateForm.value);
  }

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<SiukakDocumentType>): void {
    this.assignAuditDateForm.patchValue({ 
      document: { 
        id: 0,
        type: config.documentType,
        fkEntityId: this.permitId,
        ...document
      }
    });
  }

  onCancel(): void {
    this.assignAuditDate.emit(null);
  }
}