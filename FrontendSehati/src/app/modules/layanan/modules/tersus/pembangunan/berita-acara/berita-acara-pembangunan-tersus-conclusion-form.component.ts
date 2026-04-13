import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPembangunanTersusDocument } from "@app/core/models/gen/beritaAcaraPembangunanTersusDocument";
import { BeritaAcaraPembangunanTersusDocumentType } from "@app/core/models/gen/beritaAcaraPembangunanTersusDocumentType";
import { BeritaAcaraPembangunanTersusTask } from "@app/core/models/gen/beritaAcaraPembangunanTersusTask";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { UpdateConclusionDto } from "@app/core/models/gen/updateConclusionDto";
import { Upload } from "@app/core/models/gen/upload";
import { BeritaAcaraPembangunanTersusService } from "@app/core/services/sehati/beritaAcaraPembangunanTersus.service";
import { getBeritaAcaraPembangunanTersusDocumentConfigurations } from "@app/modules/layanan/configs/tersus/berita-acara-pembangunan-tersus-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { Subject } from "rxjs";

@Component({
  selector: 'app-berita-acara-pembangunan-tersus-conclusion-form',
  templateUrl: './berita-acara-pembangunan-tersus-conclusion-form.component.html',
  styleUrls: ['./berita-acara-pembangunan-tersus-conclusion-form.component.less']
})
export class BeritaAcaraPembangunanTersusConclusionFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: string;
  @Output() updateConclusion: EventEmitter<UpdateConclusionDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  conclusionForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPembangunanTersusDocumentType>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPembangunanTersusService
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
        let documentTypes: BeritaAcaraPembangunanTersusDocumentType[] = [];
        let conclusions: string[] = [];

        if (this.task === BeritaAcaraPembangunanTersusTask.PortAuthorityVerification) {
          documentTypes = [
            BeritaAcaraPembangunanTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
          ];
          conclusions = beritaAcara.portAuthorityConclusions;
        } else if (this.task === BeritaAcaraPembangunanTersusTask.NavigationDistrictVerification) {
          documentTypes = [
            BeritaAcaraPembangunanTersusDocumentType.DokumenLampiranDisnav,
          ];
          conclusions = beritaAcara.navigationDistrictConclusions;
        }

        this.documentConfigs = getBeritaAcaraPembangunanTersusDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPembangunanTersusDocumentType>): void {
    documentUpload<BeritaAcaraPembangunanTersusDocument, BeritaAcaraPembangunanTersusDocumentType>(this.conclusionForm, document, config, this.baId);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPembangunanTersusDocument>(this.conclusionForm, upload);
  }

  onCancel(): void {
    this.updateConclusion.emit(null);
  }
}

