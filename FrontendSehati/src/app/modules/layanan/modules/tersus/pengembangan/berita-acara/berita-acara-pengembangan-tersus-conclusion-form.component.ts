import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPengembanganTersusDocument } from "@app/core/models/gen/beritaAcaraPengembanganTersusDocument";
import { BeritaAcaraPengembanganTersusDocumentType } from "@app/core/models/gen/beritaAcaraPengembanganTersusDocumentType";
import { BeritaAcaraPengembanganTersusTask } from "@app/core/models/gen/beritaAcaraPengembanganTersusTask";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { UpdateConclusionDto } from "@app/core/models/gen/updateConclusionDto";
import { Upload } from "@app/core/models/gen/upload";
import { BeritaAcaraPengembanganTersusService } from "@app/core/services/sehati/beritaAcaraPengembanganTersus.service";
import { getBeritaAcaraPengembanganTersusDocumentConfigurations } from "@app/modules/layanan/configs/tersus/berita-acara-pengembangan-tersus-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { Subject } from "rxjs";

@Component({
  selector: 'app-berita-acara-pengembangan-tersus-conclusion-form',
  templateUrl: './berita-acara-pengembangan-tersus-conclusion-form.component.html',
  styleUrls: ['./berita-acara-pengembangan-tersus-conclusion-form.component.less']
})
export class BeritaAcaraPengembanganTersusConclusionFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: string;
  @Output() updateConclusion: EventEmitter<UpdateConclusionDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  conclusionForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPengembanganTersusDocumentType>[] = [];

  isSubmitting: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPengembanganTersusService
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
        let documentTypes: BeritaAcaraPengembanganTersusDocumentType[] = [];
        let conclusions: string[] = [];

        if (this.task === BeritaAcaraPengembanganTersusTask.PortAuthorityVerification) {
          documentTypes = [
            BeritaAcaraPengembanganTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
          ];
          conclusions = beritaAcara.portAuthorityConclusions;
        } else if (this.task === BeritaAcaraPengembanganTersusTask.NavigationDistrictVerification) {
          documentTypes = [
            BeritaAcaraPengembanganTersusDocumentType.DokumenLampiranDisnav,
          ];
          conclusions = beritaAcara.navigationDistrictConclusions;
        }

        this.documentConfigs = getBeritaAcaraPengembanganTersusDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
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
    
    this.isSubmitting = true;

    this.updateConclusion.emit(this.conclusionForm.value);
  }

  onConclusionsChange(conclusions: string[]): void {
    this.conclusionForm.get('conclusions').patchValue(conclusions);
  }

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPengembanganTersusDocumentType>): void {
    documentUpload<BeritaAcaraPengembanganTersusDocument, BeritaAcaraPengembanganTersusDocumentType>(this.conclusionForm, document, config, this.baId);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPengembanganTersusDocument>(this.conclusionForm, upload);
  }

  onCancel(): void {
    this.updateConclusion.emit(null);
  }
}

