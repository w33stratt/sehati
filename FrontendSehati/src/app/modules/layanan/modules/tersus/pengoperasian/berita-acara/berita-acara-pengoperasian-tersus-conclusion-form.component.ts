import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPengoperasianTersusDocument } from "@app/core/models/gen/beritaAcaraPengoperasianTersusDocument";
import { BeritaAcaraPengoperasianTersusDocumentType } from "@app/core/models/gen/beritaAcaraPengoperasianTersusDocumentType";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { UpdateConclusionDto } from "@app/core/models/gen/updateConclusionDto";
import { Upload } from "@app/core/models/gen/upload";
import { BeritaAcaraPengoperasianTersusService } from "@app/core/services/sehati/beritaAcaraPengoperasianTersus.service";
import { getBeritaAcaraPengoperasianTersusDocumentConfigurations } from "@app/modules/layanan/configs/tersus/berita-acara-pengoperasian-tersus-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { Subject } from "rxjs";

@Component({
  selector: 'app-berita-acara-pengoperasian-tersus-conclusion-form',
  templateUrl: './berita-acara-pengoperasian-tersus-conclusion-form.component.html',
  styleUrls: ['./berita-acara-pengoperasian-tersus-conclusion-form.component.less']
})
export class BeritaAcaraPengoperasianTersusConclusionFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: string;
  @Output() updateConclusion: EventEmitter<UpdateConclusionDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  isPartial: boolean;

  conclusionForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPengoperasianTersusDocumentType>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPengoperasianTersusService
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
        let documentTypes: BeritaAcaraPengoperasianTersusDocumentType[] = [
          BeritaAcaraPengoperasianTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
        ];
        let conclusions: string[] = beritaAcara.portAuthorityConclusions;

        this.documentConfigs = getBeritaAcaraPengoperasianTersusDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPengoperasianTersusDocumentType>): void {
    documentUpload<BeritaAcaraPengoperasianTersusDocument, BeritaAcaraPengoperasianTersusDocumentType>(this.conclusionForm, document, config, this.baId);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPengoperasianTersusDocument>(this.conclusionForm, upload);
  }

  onCancel(): void {
    this.updateConclusion.emit(null);
  }
}

