import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewContainerRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { RsoAssignAuditDateDto } from '@app/core/models/gen/rsoAssignAuditDateDto';
import { RsoDocumentType } from '@app/core/models/gen/rsoDocumentType';
import { saveAs } from 'file-saver';
import { Upload } from '@app/core/models/gen/upload';
import { RsoService } from '@app/core/services/sehati/rso.service';
import { getRsoConfigurations } from '@app/modules/layanan/configs/rso/rso.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-rso-assign-audit-date-form',
  templateUrl: './rso-assign-audit-date-form.component.html',
  styleUrls: ['./rso-assign-audit-date-form.component.less']
})
export class RsoAssignAuditDateFormComponent implements OnInit, OnDestroy {
  @Input() permitId: number;
  @Input() isReadonly: boolean = false;
  @Output() assignAuditDate: EventEmitter<RsoAssignAuditDateDto> = new EventEmitter<RsoAssignAuditDateDto>();

  destroyed$: Subject<void> = new Subject();

  assignAuditDateForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<RsoDocumentType>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private permitService: RsoService,
    private modalService: NzModalService,
    private notification: NzNotificationService,
    private viewContainerRef: ViewContainerRef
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
      date: [null, [Validators.required]],
      auditType: [null, [Validators.required]],
      location: [null, [Validators.required]],
    });
  }

  fetch(permitId: number): void {
    this.permitService
      .getAsync(permitId, { queryType: 'task' })
      .subscribe(entity => {
        let documentTypes: RsoDocumentType[] = [RsoDocumentType.UndanganDokumenPresentasiCompanyProfile];
        this.documentConfigs = getRsoConfigurations(this.permitService, entity.documents, documentTypes);
        this.assignAuditDateForm.patchValue({
          document: entity.documents.find(e => e.type === RsoDocumentType.UndanganDokumenPresentasiCompanyProfile),
          date: entity.auditDate,
          auditType: entity.auditType,
          location: entity.location,
        });
      });
  }

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<RsoDocumentType>): void {
    this.assignAuditDateForm.patchValue({
      document: {
        id: 0,
        type: config.documentType,
        fkEntityId: this.permitId,
        ...document
      }
    });
  }

  onSubmit(): void {
    validateAllFormFields(this.assignAuditDateForm);
    if (this.assignAuditDateForm.invalid)
      return;

    this.assignAuditDate.emit(this.assignAuditDateForm.value);
  }

  onCancel(): void {
    this.assignAuditDate.emit(null);
  }

  downloadFile(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.documentConfigs[0].downloadFn(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  showFilePreviewModal(upload: Upload): void {
    let modal = this.modalService.create<DocumentPreviewComponent>({
      nzTitle: 'Lihat Dokumen',
      nzContent: DocumentPreviewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
      nzWidth: '80%',
      nzStyle: { top: '20px' },
    });

    let instance = modal.getContentComponent();
    instance.isLoading = true;
    instance.download$ = this.documentConfigs[0].downloadFn(
      upload.url.split('/')[0],
      upload.url.split('/')[1],
      null
    );
    instance.download$.subscribe({
      next: (data) => {
        instance.blob = data;
        instance.isLoading = false;
      },
      error: () => {
        instance.isLoading = false;
      },
    });
  }
}