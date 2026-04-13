import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPengoperasianTuksDocument } from "@app/core/models/gen/beritaAcaraPengoperasianTuksDocument";
import { BeritaAcaraPengoperasianTuksDocumentType } from "@app/core/models/gen/beritaAcaraPengoperasianTuksDocumentType";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { UpdateConclusionDto } from "@app/core/models/gen/updateConclusionDto";
import { Upload } from "@app/core/models/gen/upload";
import { BeritaAcaraPengoperasianTuksService } from "@app/core/services/sehati/beritaAcaraPengoperasianTuks.service";
import { getBeritaAcaraPengoperasianTuksDocumentConfigurations } from "@app/modules/layanan/configs/tuks/berita-acara-pengoperasian-tuks-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { Subject } from "rxjs";

@Component({
  selector: 'app-berita-acara-pengoperasian-tuks-conclusion-form',
  templateUrl: './berita-acara-pengoperasian-tuks-conclusion-form.component.html',
  styleUrls: ['./berita-acara-pengoperasian-tuks-conclusion-form.component.less']
})
export class BeritaAcaraPengoperasianTuksConclusionFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: string;
  @Output() updateConclusion: EventEmitter<UpdateConclusionDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  isPartial: boolean;

  conclusionForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPengoperasianTuksDocumentType>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPengoperasianTuksService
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
      partialReason: [null, []],
    });
  }

  fetch(baId: number): void {
    this.baService
      .getAsync(baId, { queryType: 'task' })
      .subscribe(beritaAcara => {
        let documentTypes: BeritaAcaraPengoperasianTuksDocumentType[] = [
          BeritaAcaraPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
        ];
        let conclusions: string[] = beritaAcara.portAuthorityConclusions;

        this.documentConfigs = getBeritaAcaraPengoperasianTuksDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
        this.conclusionForm.patchValue({
          documents: beritaAcara.documents.filter(e => documentTypes.includes(e.type)),
          conclusions: conclusions,
          partialReason: beritaAcara.partialReason,
        });

        this.isPartial = beritaAcara.isPartial;

        // set partialReason to required if the status is partial
        if (this.isPartial) {
          this.f.partialReason.setValidators([Validators.required]);
          this.f.partialReason.updateValueAndValidity();
        }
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPengoperasianTuksDocumentType>): void {
    documentUpload<BeritaAcaraPengoperasianTuksDocument, BeritaAcaraPengoperasianTuksDocumentType>(this.conclusionForm, document, config, this.baId);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPengoperasianTuksDocument>(this.conclusionForm, upload);
  }

  onCancel(): void {
    this.updateConclusion.emit(null);
  }
}

