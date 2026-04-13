import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPenyesuaianTuksDocument } from "@app/core/models/gen/beritaAcaraPenyesuaianTuksDocument";
import { BeritaAcaraPenyesuaianTuksDocumentType } from "@app/core/models/gen/beritaAcaraPenyesuaianTuksDocumentType";
import { BeritaAcaraPenyesuaianTuksTask } from "@app/core/models/gen/beritaAcaraPenyesuaianTuksTask";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { PenyesuaianTuksCategory } from "@app/core/models/gen/penyesuaianTuksCategory";
import { UpdateConclusionDto } from "@app/core/models/gen/updateConclusionDto";
import { Upload } from "@app/core/models/gen/upload";
import { BeritaAcaraPenyesuaianTuksService } from "@app/core/services/sehati/beritaAcaraPenyesuaianTuks.service";
import { getBeritaAcaraPenyesuaianTuksDocumentConfigurations } from "@app/modules/layanan/configs/tuks/berita-acara-penyesuaian-tuks-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { Subject } from "rxjs";

@Component({
  selector: 'app-berita-acara-penyesuaian-tuks-conclusion-form',
  templateUrl: './berita-acara-penyesuaian-tuks-conclusion-form.component.html',
  styleUrls: ['./berita-acara-penyesuaian-tuks-conclusion-form.component.less']
})
export class BeritaAcaraPenyesuaianTuksConclusionFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: string;
  @Output() updateConclusion: EventEmitter<UpdateConclusionDto> = new EventEmitter();

  isShowJustifications: boolean;

  destroyed$: Subject<void> = new Subject();

  conclusionForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPenyesuaianTuksDocumentType>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPenyesuaianTuksService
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
      justifications: [null, []]
    });
  }

  fetch(baId: number): void {
    this.baService
      .getAsync(baId, { queryType: 'task' })
      .subscribe(beritaAcara => {
        let documentTypes: BeritaAcaraPenyesuaianTuksDocumentType[] = [];
        let conclusions: string[] = [];

        let isPortAuthority = false;
        if (this.task === BeritaAcaraPenyesuaianTuksTask.PortAuthorityVerification) {
          documentTypes = [
            BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
          ];
          conclusions = beritaAcara.portAuthorityConclusions;
          isPortAuthority = true;
        } else if (this.task === BeritaAcaraPenyesuaianTuksTask.NavigationDistrictVerification) {
          documentTypes = [
            BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranDisnav,
          ];
          conclusions = beritaAcara.navigationDistrictConclusions;
        }

        this.documentConfigs = getBeritaAcaraPenyesuaianTuksDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
        this.conclusionForm.patchValue({
          documents: beritaAcara.documents.filter(e => documentTypes.includes(e.type)),
          conclusions: conclusions,
          justifications: beritaAcara.justifications,
        });

        const enabledCategories = this.getEnabledCategories(beritaAcara.category);
        this.isShowJustifications = enabledCategories.includes(PenyesuaianTuksCategory.PenyusutanFasilitas) && isPortAuthority;

        if (this.isShowJustifications) {
          this.f.justifications.setValidators([Validators.required]);
          this.f.justifications.updateValueAndValidity();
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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPenyesuaianTuksDocumentType>): void {
    documentUpload<BeritaAcaraPenyesuaianTuksDocument, BeritaAcaraPenyesuaianTuksDocumentType>(this.conclusionForm, document, config, this.baId);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPenyesuaianTuksDocument>(this.conclusionForm, upload);
  }

  onCancel(): void {
    this.updateConclusion.emit(null);
  }

  getEnabledCategories(category: number): PenyesuaianTuksCategory[] {
    let enabledCategories: PenyesuaianTuksCategory[] = [];
    (category & PenyesuaianTuksCategory.MemilikiLegalitasSebelumBerlakunyaPm12) && enabledCategories.push(PenyesuaianTuksCategory.MemilikiLegalitasSebelumBerlakunyaPm12);
    (category & PenyesuaianTuksCategory.PenambahanBidangUsaha) && enabledCategories.push(PenyesuaianTuksCategory.PenambahanBidangUsaha);
    (category & PenyesuaianTuksCategory.PenyusutanFasilitas) && enabledCategories.push(PenyesuaianTuksCategory.PenyusutanFasilitas);
    (category & PenyesuaianTuksCategory.PerubahanPengawasUpt) && enabledCategories.push(PenyesuaianTuksCategory.PerubahanPengawasUpt);
    (category & PenyesuaianTuksCategory.PerubahanNama) && enabledCategories.push(PenyesuaianTuksCategory.PerubahanNama);
    (category & PenyesuaianTuksCategory.TersusMenjadiTuks) && enabledCategories.push(PenyesuaianTuksCategory.TersusMenjadiTuks);
    (category & PenyesuaianTuksCategory.GarisPantaiMenjadiTuks) && enabledCategories.push(PenyesuaianTuksCategory.GarisPantaiMenjadiTuks);
    (category & PenyesuaianTuksCategory.PemindahanAset) && enabledCategories.push(PenyesuaianTuksCategory.PemindahanAset);
    (category & PenyesuaianTuksCategory.Penyesuaian) && enabledCategories.push(PenyesuaianTuksCategory.Penyesuaian);
    return enabledCategories;
  }
}

