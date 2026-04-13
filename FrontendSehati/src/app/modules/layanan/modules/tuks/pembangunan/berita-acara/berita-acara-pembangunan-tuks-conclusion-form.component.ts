import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPembangunanTuksDocument } from "@app/core/models/gen/beritaAcaraPembangunanTuksDocument";
import { BeritaAcaraPembangunanTuksDocumentType } from "@app/core/models/gen/beritaAcaraPembangunanTuksDocumentType";
import { BeritaAcaraPembangunanTuksTask } from "@app/core/models/gen/beritaAcaraPembangunanTuksTask";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { UpdateConclusionDto } from "@app/core/models/gen/updateConclusionDto";
import { Upload } from "@app/core/models/gen/upload";
import { BeritaAcaraPembangunanTuksService } from "@app/core/services/sehati/beritaAcaraPembangunanTuks.service";
import { getBeritaAcaraPembangunanTuksDocumentConfigurations } from "@app/modules/layanan/configs/tuks/berita-acara-pembangunan-tuks-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { Subject } from "rxjs";

@Component({
  selector: 'app-berita-acara-pembangunan-tuks-conclusion-form',
  templateUrl: './berita-acara-pembangunan-tuks-conclusion-form.component.html',
  styleUrls: ['./berita-acara-pembangunan-tuks-conclusion-form.component.less']
})
export class BeritaAcaraPembangunanTuksConclusionFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: string;
  @Output() updateConclusion: EventEmitter<UpdateConclusionDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  conclusionForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPembangunanTuksDocumentType>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPembangunanTuksService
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
        let documentTypes: BeritaAcaraPembangunanTuksDocumentType[] = [];
        let conclusions: string[] = [];

        if (this.task === BeritaAcaraPembangunanTuksTask.PortAuthorityVerification) {
          documentTypes = [
            BeritaAcaraPembangunanTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
          ];
          conclusions = beritaAcara.portAuthorityConclusions;
        } else if (this.task === BeritaAcaraPembangunanTuksTask.NavigationDistrictVerification) {
          documentTypes = [
            BeritaAcaraPembangunanTuksDocumentType.DokumenLampiranDisnav,
          ];
          conclusions = beritaAcara.navigationDistrictConclusions;
        }

        this.documentConfigs = getBeritaAcaraPembangunanTuksDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPembangunanTuksDocumentType>): void {
    documentUpload<BeritaAcaraPembangunanTuksDocument, BeritaAcaraPembangunanTuksDocumentType>(this.conclusionForm, document, config, this.baId);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPembangunanTuksDocument>(this.conclusionForm, upload);
  }  

  onCancel(): void {
    this.updateConclusion.emit(null);
  }
}

