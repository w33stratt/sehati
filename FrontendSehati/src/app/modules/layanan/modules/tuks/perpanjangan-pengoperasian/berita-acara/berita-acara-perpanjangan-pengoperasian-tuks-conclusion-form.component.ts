import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPerpanjanganPengoperasianTuksDocument } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksDocument";
import { BeritaAcaraPerpanjanganPengoperasianTuksDocumentType } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksDocumentType";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { UpdateConclusionDto } from "@app/core/models/gen/updateConclusionDto";
import { Upload } from "@app/core/models/gen/upload";
import { BeritaAcaraPerpanjanganPengoperasianTuksService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTuks.service";
import { getBeritaAcaraPerpanjanganPengoperasianTuksDocumentConfigurations } from "@app/modules/layanan/configs/tuks/berita-acara-perpanjangan-pengoperasian-tuks-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { Subject } from "rxjs";

@Component({
  selector: 'app-berita-acara-perpanjangan-pengoperasian-tuks-conclusion-form',
  templateUrl: './berita-acara-perpanjangan-pengoperasian-tuks-conclusion-form.component.html',
  styleUrls: ['./berita-acara-perpanjangan-pengoperasian-tuks-conclusion-form.component.less']
})
export class BeritaAcaraPerpanjanganPengoperasianTuksConclusionFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: string;
  @Output() updateConclusion: EventEmitter<UpdateConclusionDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  conclusionForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengoperasianTuksDocumentType>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPerpanjanganPengoperasianTuksService
  ) { }


  ngOnInit(): void {
    this.conclusionForm = this.createConclusionForm(this.formBuilder);
    this.baId && this.fetch(this.baId);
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
    });
  }

  fetch(baId: number): void {
    this.baService
      .getAsync(baId, { queryType: 'task' })
      .subscribe(beritaAcara => {
        let documentTypes: BeritaAcaraPerpanjanganPengoperasianTuksDocumentType[] = [];
        let conclusions: string[] = [];

        documentTypes = [
          BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
        ];
        
        conclusions = beritaAcara.portAuthorityConclusions;

        this.documentConfigs = getBeritaAcaraPerpanjanganPengoperasianTuksDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
        this.conclusionForm.patchValue({
          documents: beritaAcara.documents.filter(e => documentTypes.includes(e.type)),
          conclusions: conclusions,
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengoperasianTuksDocumentType>): void {
    documentUpload<BeritaAcaraPerpanjanganPengoperasianTuksDocument, BeritaAcaraPerpanjanganPengoperasianTuksDocumentType>(this.conclusionForm, document, config, this.baId);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPerpanjanganPengoperasianTuksDocument>(this.conclusionForm, upload);
  }

  onCancel(): void {
    this.updateConclusion.emit(null);
  }
}