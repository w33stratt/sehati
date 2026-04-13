import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { BeritaAcaraPerpanjanganPengembanganTersusDocumentType } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusDocumentType';
import { BeritaAcaraPerpanjanganPengembanganTersusTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusTask';
import { Employee } from '@app/core/models/gen/employee';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { UpdateAuditorDto } from '@app/core/models/gen/updateAuditorDto';
import { BeritaAcaraPerpanjanganPengembanganTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengembanganTersus.service';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { getBeritaAcaraPerpanjanganPengembanganTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/berita-acara-perpanjangan-pengembangan-tersus-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-berita-acara-perpanjangan-pengembangan-tersus-auditor-form',
  templateUrl: './berita-acara-perpanjangan-pengembangan-tersus-auditor-form.component.html',
  styleUrls: ['./berita-acara-perpanjangan-pengembangan-tersus-auditor-form.component.less']
})
export class BeritaAcaraPerpanjanganPengembanganTersusAuditorFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: BeritaAcaraPerpanjanganPengembanganTersusTask;
  @Output() updateAuditor: EventEmitter<UpdateAuditorDto> = new EventEmitter<UpdateAuditorDto>();

  destroyed$: Subject<void> = new Subject();

  updateAuditorForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengembanganTersusDocumentType>[] = [];
  employees: Employee[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPerpanjanganPengembanganTersusService,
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
        let documentTypes: BeritaAcaraPerpanjanganPengembanganTersusDocumentType[] = [];
        if (this.task === BeritaAcaraPerpanjanganPengembanganTersusTask.PortAuthorityVerification) {
          documentTypes = [BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasPenyelenggaraPelabuhan];
          isPortAuthority = true;
        } else if (this.task === BeritaAcaraPerpanjanganPengembanganTersusTask.NavigationDistrictVerification) {
          documentTypes = [BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasDisnav];
          isPortAuthority = false;
        }

        this.documentConfigs = getBeritaAcaraPerpanjanganPengembanganTersusDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengembanganTersusDocumentType>): void {
    this.updateAuditorForm.patchValue({ document: document });
  }

  onEmployeeChange(employees: Employee[]): void {
    this.updateAuditorForm.patchValue({ employeeIds: employees.map(e => e.id) });
  }

  onCancel(): void {
    this.updateAuditor.emit(null);
  }
}