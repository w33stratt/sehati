import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewContainerRef } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { SiukakDocumentType } from "@app/core/models/gen/siukakDocumentType";
import { SiukakUploadNcDto } from "@app/core/models/gen/siukakUploadNcDto";
import { saveAs } from 'file-saver';
import { Upload } from "@app/core/models/gen/upload";
import { SiukakService } from "@app/core/services/sehati/siukak.service";
import { getSiukakDocumentConfigurations } from "@app/modules/layanan/configs/siukak/siukak-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { Subject } from "rxjs";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzModalService } from "ng-zorro-antd/modal";
import { DocumentPreviewComponent } from "@app/shared/components/document-preview/document-preview.component";

@Component({
  selector: 'app-siukak-nc-form',
  templateUrl: './siukak-nc-form.component.html',
  styleUrls: ['./siukak-nc-form.component.less']
})
export class SiukakNcFormComponent implements OnInit, OnDestroy {
  @Input() permitId: number;
  @Output() uploadNc: EventEmitter<SiukakUploadNcDto> = new EventEmitter<SiukakUploadNcDto>();

  destroyed$: Subject<void> = new Subject();

  ncForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<SiukakDocumentType>[] = [];
  auditorsDocuments: Partial<DocumentUploadConfiguration<SiukakDocumentType>>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private permitService: SiukakService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.ncForm = this.createNcForm(this.formBuilder);
    this.permitId && this.fetch(this.permitId);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.ncForm.controls; }

  createNcForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      document: [null, [Validators.required]],
    });
  }

  fetch(permitId: number): void {
    this.permitService
      .getAsync(permitId, { queryType: 'task' })
      .subscribe(entity => {
        let documentTypes: SiukakDocumentType[] = [SiukakDocumentType.DokumenPemenuhanNC];
        this.documentConfigs = getSiukakDocumentConfigurations(this.permitService, entity.documents, documentTypes);
        this.auditorsDocuments = getSiukakDocumentConfigurations(this.permitService, entity.documents, [
          SiukakDocumentType.HasilVerifikasiAudit,
          SiukakDocumentType.AbsensiEvaluator,
          SiukakDocumentType.AuditPlan,
          SiukakDocumentType.Kesimpulan,
          SiukakDocumentType.DokumentasiPelaksanaanAudit,
        ]);

        this.ncForm.patchValue({
          document: entity.documents.find(e => e.type === SiukakDocumentType.DokumenPemenuhanNC),
        });
      });
  }

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<SiukakDocumentType>): void {
    this.ncForm.patchValue({
      document: {
        id: 0,
        type: config.documentType,
        fkEntityId: this.permitId,
        ...document
      }
    });
  }

  onSubmit(): void {
    validateAllFormFields(this.ncForm);
    if (this.ncForm.invalid)
      return;

    this.uploadNc.emit(this.ncForm.value);
  }

  onCancel(): void {
    this.uploadNc.emit(null);
  }

  downloadFile(upload: Upload, type: SiukakDocumentType): void {
    let urlParts = upload.url.split('/');
    this.auditorsDocuments.find(d => d.documentType === type).downloadFn(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  showFilePreviewModal(upload: Upload, type: SiukakDocumentType): void {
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
    instance.download$ = this.auditorsDocuments.find(d => d.documentType === type).downloadFn(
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

