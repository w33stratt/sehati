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
import { Employee } from '@app/core/models/gen/employee';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { SiukakDocumentType } from '@app/core/models/gen/siukakDocumentType';
import { SiukakTask } from '@app/core/models/gen/siukakTask';
import { UpdateAuditorDto } from '@app/core/models/gen/updateAuditorDto';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { getSiukakDocumentConfigurations } from '@app/modules/layanan/configs/siukak/siukak-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-siukak-auditor-form',
  templateUrl: './siukak-auditor-form.component.html',
  styleUrls: ['./siukak-auditor-form.component.less'],
})
export class SiukakAuditorFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: SiukakTask;
  @Output() updateAuditor: EventEmitter<UpdateAuditorDto> =
    new EventEmitter<UpdateAuditorDto>();

  destroyed$: Subject<void> = new Subject();

  updateAuditorForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<SiukakDocumentType>[] = [];
  employees: Employee[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private permitService: SiukakService
  ) { }

  ngOnInit(): void {
    this.updateAuditorForm = this.createAuditorForm(this.formBuilder);
    this.baId && this.fetch(this.baId);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.updateAuditorForm.controls;
  }

  createAuditorForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      document: [null, [Validators.required]],
      employeeIds: [[], [ArrayValidators.minLength(1)]],
    });
  }

  fetch(id: number): void {
    this.permitService
      .getAsync(id, { queryType: 'task' })
      .subscribe((entity) => {
        let documentTypes: SiukakDocumentType[] = [
          SiukakDocumentType.SuratPerintahTugasEvaluator,
        ];

        this.documentConfigs = getSiukakDocumentConfigurations(
          this.permitService,
          entity.documents,
          documentTypes
        );
        this.employees = entity.evaluators
          .map((e) => e.evaluator.employee);
        this.updateAuditorForm.patchValue({
          document: entity.documents.find(
            (e) => e.type === documentTypes[0]
          ),
          employeeIds: this.employees.map((e) => e.id),
        });
      });
  }

  onSubmit(): void {
    validateAllFormFields(this.updateAuditorForm);
    if (this.updateAuditorForm.invalid) return;

    this.updateAuditor.emit(this.updateAuditorForm.value);
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<SiukakDocumentType>
  ): void {
    this.updateAuditorForm.patchValue({ document: document });
  }

  onEmployeeChange(employees: Employee[]): void {
    this.updateAuditorForm.patchValue({
      employeeIds: employees.map((e) => e.id),
    });
  }

  onCancel(): void {
    this.updateAuditor.emit(null);
  }
}
