import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { BeritaAcaraPengembanganTuksDocumentType } from '@app/core/models/gen/beritaAcaraPengembanganTuksDocumentType';
import { BeritaAcaraPengembanganTuksTask } from '@app/core/models/gen/beritaAcaraPengembanganTuksTask';
import { Employee } from '@app/core/models/gen/employee';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { UpdateAuditorDto } from '@app/core/models/gen/updateAuditorDto';
import { BeritaAcaraPengembanganTuksService } from '@app/core/services/sehati/beritaAcaraPengembanganTuks.service';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { getBeritaAcaraPengembanganTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/berita-acara-pengembangan-tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-berita-acara-pengembangan-tuks-auditor-form',
  templateUrl: './berita-acara-pengembangan-tuks-auditor-form.component.html',
  styleUrls: ['./berita-acara-pengembangan-tuks-auditor-form.component.less']
})
export class BeritaAcaraPengembanganTuksAuditorFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: BeritaAcaraPengembanganTuksTask;
  @Output() updateAuditor: EventEmitter<UpdateAuditorDto> = new EventEmitter<UpdateAuditorDto>();

  destroyed$: Subject<void> = new Subject();

  updateAuditorForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPengembanganTuksDocumentType>[] = [];
  employees: Employee[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPengembanganTuksService,
  ) { }

  ngOnInit(): void {
    this.updateAuditorForm = this.createAuditorForm(this.formBuilder);
    this.baId && this.fetch(this.baId);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.updateAuditorForm.controls; }

  createAuditorForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      document: [null, [Validators.required]],
      employeeIds: [[], [ArrayValidators.minLength(1)]]
    });
  }

  fetch(baId: number): void {
    this.baService
      .getAsync(baId, { queryType: 'task' })
      .subscribe(beritaAcara => {
        let isPortAuthority: boolean = false;
        let documentTypes: BeritaAcaraPengembanganTuksDocumentType[] = [];
        if (this.task === BeritaAcaraPengembanganTuksTask.PortAuthorityVerification) {
          documentTypes = [BeritaAcaraPengembanganTuksDocumentType.SuratTugasPenyelenggaraPelabuhan];
          isPortAuthority = true;
        } else if (this.task === BeritaAcaraPengembanganTuksTask.NavigationDistrictVerification) {
          documentTypes = [BeritaAcaraPengembanganTuksDocumentType.SuratTugasDisnav];
          isPortAuthority = false;
        }

        this.documentConfigs = getBeritaAcaraPengembanganTuksDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
        this.employees = beritaAcara.auditors.filter(e => e.isPortAuthority === isPortAuthority).map(e => e.employee);
        this.updateAuditorForm.patchValue({
          document: beritaAcara.documents.find(e => e.type === documentTypes[0]),
          employeeIds: this.employees.map(e => e.id)
        });
      });
  }

  onSubmit(): void {
    validateAllFormFields(this.updateAuditorForm);
    if (this.updateAuditorForm.invalid)
      return;

    this.updateAuditor.emit(this.updateAuditorForm.value);
  }

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPengembanganTuksDocumentType>): void {
    this.updateAuditorForm.patchValue({ document: document });
  }

  onEmployeeChange(employees: Employee[]): void {
    this.updateAuditorForm.patchValue({ employeeIds: employees.map(e => e.id) });
  }

  onCancel(): void {
    this.updateAuditor.emit(null);
  }
}