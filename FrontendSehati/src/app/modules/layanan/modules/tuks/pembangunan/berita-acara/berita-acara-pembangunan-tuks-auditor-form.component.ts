import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { BeritaAcaraPembangunanTuksDocumentType } from '@app/core/models/gen/beritaAcaraPembangunanTuksDocumentType';
import { BeritaAcaraPembangunanTuksTask } from '@app/core/models/gen/beritaAcaraPembangunanTuksTask';
import { Employee } from '@app/core/models/gen/employee';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { UpdateAuditorDto } from '@app/core/models/gen/updateAuditorDto';
import { BeritaAcaraPembangunanTuksService } from '@app/core/services/sehati/beritaAcaraPembangunanTuks.service';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { getBeritaAcaraPembangunanTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/berita-acara-pembangunan-tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-berita-acara-pembangunan-tuks-auditor-form',
  templateUrl: './berita-acara-pembangunan-tuks-auditor-form.component.html',
  styleUrls: ['./berita-acara-pembangunan-tuks-auditor-form.component.less']
})
export class BeritaAcaraPembangunanTuksAuditorFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: BeritaAcaraPembangunanTuksTask;
  @Output() updateAuditor: EventEmitter<UpdateAuditorDto> = new EventEmitter<UpdateAuditorDto>();

  destroyed$: Subject<void> = new Subject();

  updateAuditorForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPembangunanTuksDocumentType>[] = [];
  employees: Employee[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPembangunanTuksService,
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
        let documentTypes: BeritaAcaraPembangunanTuksDocumentType[] = [];
        if (this.task === BeritaAcaraPembangunanTuksTask.PortAuthorityVerification) {
          documentTypes = [BeritaAcaraPembangunanTuksDocumentType.SuratTugasPenyelenggaraPelabuhan];
          isPortAuthority = true;
        } else if (this.task === BeritaAcaraPembangunanTuksTask.NavigationDistrictVerification) {
          documentTypes = [BeritaAcaraPembangunanTuksDocumentType.SuratTugasDisnav];
          isPortAuthority = false;
        }

        this.documentConfigs = getBeritaAcaraPembangunanTuksDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPembangunanTuksDocumentType>): void {
    this.updateAuditorForm.patchValue({ document: document });
  }

  onEmployeeChange(employees: Employee[]): void {
    this.updateAuditorForm.patchValue({ employeeIds: employees.map(e => e.id) });
  }

  onCancel(): void {
    this.updateAuditor.emit(null);
  }
}