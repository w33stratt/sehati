import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPengembanganTuksDocument } from "@app/core/models/gen/beritaAcaraPengembanganTuksDocument";
import { BeritaAcaraPengembanganTuksDocumentType } from "@app/core/models/gen/beritaAcaraPengembanganTuksDocumentType";
import { BeritaAcaraPengembanganTuksTask } from "@app/core/models/gen/beritaAcaraPengembanganTuksTask";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { UpdateConclusionDto } from "@app/core/models/gen/updateConclusionDto";
import { Upload } from "@app/core/models/gen/upload";
import { BeritaAcaraPengembanganTuksService } from "@app/core/services/sehati/beritaAcaraPengembanganTuks.service";
import { getBeritaAcaraPengembanganTuksDocumentConfigurations } from "@app/modules/layanan/configs/tuks/berita-acara-pengembangan-tuks-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { Subject } from "rxjs";

@Component({
  selector: 'app-berita-acara-pengembangan-tuks-conclusion-form',
  templateUrl: './berita-acara-pengembangan-tuks-conclusion-form.component.html',
  styleUrls: ['./berita-acara-pengembangan-tuks-conclusion-form.component.less']
})
export class BeritaAcaraPengembanganTuksConclusionFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: string;
  @Output() updateConclusion: EventEmitter<UpdateConclusionDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  conclusionForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPengembanganTuksDocumentType>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPengembanganTuksService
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
        let documentTypes: BeritaAcaraPengembanganTuksDocumentType[] = [];
        let conclusions: string[] = [];

        if (this.task === BeritaAcaraPengembanganTuksTask.PortAuthorityVerification) {
          documentTypes = [
            BeritaAcaraPengembanganTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
          ];
          conclusions = beritaAcara.portAuthorityConclusions;
        } else if (this.task === BeritaAcaraPengembanganTuksTask.NavigationDistrictVerification) {
          documentTypes = [
            BeritaAcaraPengembanganTuksDocumentType.DokumenLampiranDisnav,
          ];
          conclusions = beritaAcara.navigationDistrictConclusions;
        }

        this.documentConfigs = getBeritaAcaraPengembanganTuksDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
        this.conclusionForm.patchValue({
          documents:  beritaAcara.documents.filter(e => documentTypes.includes(e.type)),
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPengembanganTuksDocumentType>): void {
    documentUpload<BeritaAcaraPengembanganTuksDocument, BeritaAcaraPengembanganTuksDocumentType>(this.conclusionForm, document, config, this.baId);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPengembanganTuksDocument>(this.conclusionForm, upload);
  }

  onCancel(): void {
    this.updateConclusion.emit(null);
  }
}

