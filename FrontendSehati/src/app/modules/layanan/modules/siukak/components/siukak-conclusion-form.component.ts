import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewContainerRef } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { SiukakDocument } from "@app/core/models/gen/siukakDocument";
import { SiukakDocumentType } from "@app/core/models/gen/siukakDocumentType";
import { UpdateConclusionDto } from "@app/core/models/gen/updateConclusionDto";
import { Upload } from "@app/core/models/gen/upload";
import { saveAs } from 'file-saver';
import { SiukakService } from "@app/core/services/sehati/siukak.service";
import { getSiukakDocumentConfigurations } from "@app/modules/layanan/configs/siukak/siukak-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { Subject } from "rxjs";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzModalService } from "ng-zorro-antd/modal";
import { DocumentPreviewComponent } from "@app/shared/components/document-preview/document-preview.component";

@Component({
  selector: 'app-siukak-conclusion-form',
  templateUrl: './siukak-conclusion-form.component.html',
  styleUrls: ['./siukak-conclusion-form.component.less']
})
export class SiukakConclusionFormComponent implements OnInit, OnDestroy {
  @Input() siukakId: number;
  @Input() task: string;
  @Output() updateConclusion: EventEmitter<UpdateConclusionDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  conclusionForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<SiukakDocumentType>[] = [];
  ncDocuments: Partial<DocumentUploadConfiguration<SiukakDocumentType>>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private permitService: SiukakService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }


  ngOnInit(): void {
    this.conclusionForm = this.createConclusionForm(this.formBuilder);
    this.siukakId && this.fetch(this.siukakId);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.conclusionForm.controls; }

  createConclusionForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      documents: [null, []],
      conclusions: [[], []],
      isNc: [false, []],
    });
  }

  fetch(siukakId: number): void {
    this.permitService
      .getAsync(siukakId, { queryType: 'task' })
      .subscribe(entity => {
        let documentTypes: SiukakDocumentType[] = [SiukakDocumentType.DokumentasiPelaksanaanAudit, SiukakDocumentType.HasilVerifikasiAudit, SiukakDocumentType.AuditPlan, SiukakDocumentType.Kesimpulan, SiukakDocumentType.AbsensiEvaluator];
        let conclusions: string[] = [];

        conclusions = entity.evaluatorConclusions || [];
        this.ncDocuments = getSiukakDocumentConfigurations(this.permitService, entity.documents, [
          SiukakDocumentType.DokumenPemenuhanNC
        ]);

        this.documentConfigs = getSiukakDocumentConfigurations(this.permitService, entity.documents, documentTypes);
        this.conclusionForm.patchValue({
          documents: entity.documents.filter(e => documentTypes.includes(e.type)),
          conclusions: conclusions,
          isNc: entity.isNc,
        });
      })
  }

  onSubmit(): void {
    validateAllFormFields(this.conclusionForm)
    if (this.conclusionForm.invalid)
      return;

    this.updateConclusion.emit(this.conclusionForm.value);
  }

  onConclusionsChange(conclusions: string[]): void {
    this.conclusionForm.get('conclusions').patchValue(conclusions);
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<SiukakDocumentType>
  ): void {
    documentUpload<SiukakDocument, SiukakDocumentType>(this.conclusionForm, document, config, this.siukakId);
  }

  onCancel(): void {
    this.updateConclusion.emit(null);
  }

  downloadFile(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.ncDocuments[0].downloadFn(urlParts[0], urlParts[1], null).subscribe({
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
    instance.download$ = this.ncDocuments[0].downloadFn(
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

