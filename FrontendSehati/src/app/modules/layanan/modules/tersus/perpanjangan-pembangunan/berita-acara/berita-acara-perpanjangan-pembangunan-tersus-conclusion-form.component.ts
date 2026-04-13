import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPerpanjanganPembangunanTersusDocument } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusDocument";
import { BeritaAcaraPerpanjanganPembangunanTersusDocumentType } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusDocumentType";
import { BeritaAcaraPerpanjanganPembangunanTersusTask } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusTask";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { UpdateConclusionDto } from "@app/core/models/gen/updateConclusionDto";
import { Upload } from "@app/core/models/gen/upload";
import { BeritaAcaraPerpanjanganPembangunanTersusService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPembangunanTersus.service";
import { getBeritaAcaraPerpanjanganPembangunanTersusDocumentConfigurations } from "@app/modules/layanan/configs/tersus/berita-acara-perpanjangan-pembangunan-tersus-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { Subject } from "rxjs";

@Component({
  selector: 'app-berita-acara-perpanjangan-pembangunan-tersus-conclusion-form',
  templateUrl: './berita-acara-perpanjangan-pembangunan-tersus-conclusion-form.component.html',
  styleUrls: ['./berita-acara-perpanjangan-pembangunan-tersus-conclusion-form.component.less']
})
export class BeritaAcaraPerpanjanganPembangunanTersusConclusionFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: string;
  @Output() updateConclusion: EventEmitter<UpdateConclusionDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  conclusionForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPerpanjanganPembangunanTersusDocumentType>[] = [];

  isPortAuthority: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPerpanjanganPembangunanTersusService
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
      lateReason: [null, []],
    });
  }

  fetch(baId: number): void {
    this.baService
      .getAsync(baId, { queryType: 'task' })
      .subscribe(beritaAcara => {
        let documentTypes: BeritaAcaraPerpanjanganPembangunanTersusDocumentType[] = [];
        let conclusions: string[] = [];

        if (this.task === BeritaAcaraPerpanjanganPembangunanTersusTask.PortAuthorityVerification) {
          documentTypes = [
            BeritaAcaraPerpanjanganPembangunanTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
          ];
          conclusions = beritaAcara.portAuthorityConclusions;
          this.isPortAuthority = true;
        } else if (this.task === BeritaAcaraPerpanjanganPembangunanTersusTask.NavigationDistrictVerification) {
          documentTypes = [
            BeritaAcaraPerpanjanganPembangunanTersusDocumentType.DokumenLampiranDisnav,
          ];
          conclusions = beritaAcara.navigationDistrictConclusions;
        }

        this.documentConfigs = getBeritaAcaraPerpanjanganPembangunanTersusDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
        this.conclusionForm.patchValue({
          documents: beritaAcara.documents.filter(e => documentTypes.includes(e.type)),
          conclusions: conclusions,
          lateReason: beritaAcara.lateReason,
        });

        if(this.isPortAuthority){
          this.f.lateReason.setValidators([Validators.required]);
          this.f.lateReason.updateValueAndValidity();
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPerpanjanganPembangunanTersusDocumentType>): void {
    documentUpload<BeritaAcaraPerpanjanganPembangunanTersusDocument, BeritaAcaraPerpanjanganPembangunanTersusDocumentType>(this.conclusionForm, document, config, this.baId);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPerpanjanganPembangunanTersusDocument>(this.conclusionForm, upload);
  }

  onCancel(): void {
    this.updateConclusion.emit(null);
  }
}