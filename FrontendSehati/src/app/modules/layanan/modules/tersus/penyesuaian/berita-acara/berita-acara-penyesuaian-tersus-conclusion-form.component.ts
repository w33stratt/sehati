import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPenyesuaianTersusDocument } from "@app/core/models/gen/beritaAcaraPenyesuaianTersusDocument";
import { BeritaAcaraPenyesuaianTersusDocumentType } from "@app/core/models/gen/beritaAcaraPenyesuaianTersusDocumentType";
import { BeritaAcaraPenyesuaianTersusTask } from "@app/core/models/gen/beritaAcaraPenyesuaianTersusTask";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { PenyesuaianTersusCategory } from "@app/core/models/gen/penyesuaianTersusCategory";
import { UpdateConclusionDto } from "@app/core/models/gen/updateConclusionDto";
import { Upload } from "@app/core/models/gen/upload";
import { BeritaAcaraPenyesuaianTersusService } from "@app/core/services/sehati/beritaAcaraPenyesuaianTersus.service";
import { getBeritaAcaraPenyesuaianTersusDocumentConfigurations } from "@app/modules/layanan/configs/tersus/berita-acara-penyesuaian-tersus-document.config";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { documentUpload, documentUploadRemove } from "@app/modules/shared-layanan/components/document-upload/document-upload.helper";
import { Subject } from "rxjs";

@Component({
  selector: 'app-berita-acara-penyesuaian-tersus-conclusion-form',
  templateUrl: './berita-acara-penyesuaian-tersus-conclusion-form.component.html',
  styleUrls: ['./berita-acara-penyesuaian-tersus-conclusion-form.component.less']
})
export class BeritaAcaraPenyesuaianTersusConclusionFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Input() task: string;
  @Output() updateConclusion: EventEmitter<UpdateConclusionDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  isShowJustifications: boolean;

  conclusionForm: FormGroup;
  documentConfigs: DocumentUploadConfiguration<BeritaAcaraPenyesuaianTersusDocumentType>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPenyesuaianTersusService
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
        let documentTypes: BeritaAcaraPenyesuaianTersusDocumentType[] = [];
        let conclusions: string[] = [];
        let isPortAuthority = false;

        if (this.task === BeritaAcaraPenyesuaianTersusTask.PortAuthorityVerification) {
          documentTypes = [
            BeritaAcaraPenyesuaianTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
          ];
          conclusions = beritaAcara.portAuthorityConclusions;
          isPortAuthority = true;
        } else if (this.task === BeritaAcaraPenyesuaianTersusTask.NavigationDistrictVerification) {
          documentTypes = [
            BeritaAcaraPenyesuaianTersusDocumentType.DokumenLampiranDisnav,
          ];
          conclusions = beritaAcara.navigationDistrictConclusions;
        }

        this.documentConfigs = getBeritaAcaraPenyesuaianTersusDocumentConfigurations(this.baService, beritaAcara.documents, documentTypes);
        this.conclusionForm.patchValue({
          documents: beritaAcara.documents.filter(e => documentTypes.includes(e.type)),
          conclusions: conclusions,
          justifications: beritaAcara.justifications,
        });


        const enabledCategories = this.getEnabledCategories(beritaAcara.category);
        this.isShowJustifications = enabledCategories.includes(PenyesuaianTersusCategory.PenyusutanFasilitas) && isPortAuthority;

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

  onDocumentUpload(document: ILayananDocument, config: DocumentUploadConfiguration<BeritaAcaraPenyesuaianTersusDocumentType>): void {
    documentUpload<BeritaAcaraPenyesuaianTersusDocument, BeritaAcaraPenyesuaianTersusDocumentType>(this.conclusionForm, document, config, this.baId);
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<BeritaAcaraPenyesuaianTersusDocument>(this.conclusionForm, upload);
  }

  onCancel(): void {
    this.updateConclusion.emit(null);
  }

  
  getEnabledCategories(category: number): PenyesuaianTersusCategory[] {
    let enabledCategories: PenyesuaianTersusCategory[] = [];
    (category & PenyesuaianTersusCategory.MemilikiLegalitasSebelumBerlakunyaPm12) && enabledCategories.push(PenyesuaianTersusCategory.MemilikiLegalitasSebelumBerlakunyaPm12);
    (category & PenyesuaianTersusCategory.PenambahanBidangUsaha) && enabledCategories.push(PenyesuaianTersusCategory.PenambahanBidangUsaha);
    (category & PenyesuaianTersusCategory.PenyusutanFasilitas) && enabledCategories.push(PenyesuaianTersusCategory.PenyusutanFasilitas);
    (category & PenyesuaianTersusCategory.PerubahanPengawasUpt) && enabledCategories.push(PenyesuaianTersusCategory.PerubahanPengawasUpt);
    (category & PenyesuaianTersusCategory.PerubahanNama) && enabledCategories.push(PenyesuaianTersusCategory.PerubahanNama);
    (category & PenyesuaianTersusCategory.TuksMenjadiTersus) && enabledCategories.push(PenyesuaianTersusCategory.TuksMenjadiTersus);
    (category & PenyesuaianTersusCategory.GarisPantaiMenjadiTersus) && enabledCategories.push(PenyesuaianTersusCategory.GarisPantaiMenjadiTersus);
    (category & PenyesuaianTersusCategory.PemindahanAset) && enabledCategories.push(PenyesuaianTersusCategory.PemindahanAset);
    (category & PenyesuaianTersusCategory.Penyesuaian) && enabledCategories.push(PenyesuaianTersusCategory.Penyesuaian);
    return enabledCategories;
  }
}

