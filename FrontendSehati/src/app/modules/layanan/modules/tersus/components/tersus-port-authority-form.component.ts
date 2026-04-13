import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { LayananType } from "@app/core/models/gen/layananType";
import { PenyesuaianTersusCategory } from "@app/core/models/gen/penyesuaianTersusCategory";
import { Tersus } from "@app/core/models/gen/tersus";
import { TersusDocumentType } from "@app/core/models/gen/tersusDocumentType";
import { UpdatePortAuthorityFormDto } from "@app/core/models/gen/updatePortAuthorityFormDto";
import { TersusService } from "@app/core/services/sehati/tersus.service";
import { getAllTersusDocumentTypes, getAllTersusDocumentTypesForPengembangan, getAllTersusDocumentTypesForPengoperasian, getAllTersusDocumentTypesForPenyesuaian, getAllTersusDocumentTypesForPerpanjanganPembangunan, getAllTersusDocumentTypesForPerpanjanganPengembangan, getAllTersusDocumentTypesForPerpanjanganPengoperasian } from "@app/modules/layanan/configs/tersus/tersus-document.config";
import { ReplaySubject, Subject } from "rxjs";
import { EnableTersusPropertyForPortAuthority, createTersusForm } from "./tersus-form";

@Component({
  selector: "app-tersus-port-authority-form",
  templateUrl: "./tersus-port-authority-form.component.html",
  styleUrls: ["./tersus-port-authority-form.component.less"],
})
export class TersusPortAuthorityFormComponent implements OnInit, OnDestroy {
  @Input() tersusId: number;
  @Input() tersusDocumentTypes: TersusDocumentType[] = [];
  @Input() isShowSbnpFacilitiesChecklist: boolean = false;
  @Output() updatePortAuthorityForm: EventEmitter<UpdatePortAuthorityFormDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  tersus: Tersus;
  tersusForm: FormGroup;
  sourceTersus: Tersus;

  updateTersus$: ReplaySubject<Tersus> = new ReplaySubject(1);
  
  tersusEnabledProperty: number = EnableTersusPropertyForPortAuthority;

  sbnpFacilities: string[] = [];
  isSbnpFacilitiesValid: boolean = false;

  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;  

  constructor(
    private formBuilder: FormBuilder,
    private tersusService: TersusService,
  ) { }

  ngOnInit(): void {
    this.tersusForm = createTersusForm(this.formBuilder);
    this.tersusId && this.fetch(this.tersusId);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.tersusForm.controls; }

  fetch(tersusId: number): void {
    this.tersusService
      .getAsync(tersusId, { queryType: 'full' })
      .subscribe(tersus => {
        this.tersusForm.patchValue(tersus);
        this.updateTersus$.next(tersus);
        this.sbnpFacilities = tersus.sbnpFacilities;
        this.sourceTersus = JSON.parse(JSON.stringify(tersus));        
      });
  }

  onSbnpFacilitiesChange(isValid: boolean): void {
    this.isSbnpFacilitiesValid = isValid;
  }

  onSubmit(): void {
    validateAllFormFields(this.tersusForm);

    if (this.tersusForm.invalid
      || (this.isShowSbnpFacilitiesChecklist && !this.isSbnpFacilitiesValid))
      return;

    this.isSubmitting = true;  

    this.updatePortAuthorityForm.emit(this.tersusForm.value);
  }

  onCancel(): void {
    this.updatePortAuthorityForm.emit(null);
  }

  openSidebar(): void {
    this.isSidebarVisible = true;
  }

  closeSidebar(): void {
    this.isSidebarVisible = false;
  }

  // getTersusDocumentTypes(tersus: Tersus): TersusDocumentType[] {
  //   switch(tersus.layananType) {
  //     case LayananType.BaPembangunanTersus:
  //       return getAllTersusDocumentTypes();
  //     case LayananType.BaPengembanganTersus:
  //       return getAllTersusDocumentTypesForPengembangan();
  //     case LayananType.BaPengoperasianTersus:
  //       return getAllTersusDocumentTypesForPengoperasian();
  //     case LayananType.BaPenyesuaianTersus:
  //       return getAllTersusDocumentTypesForPenyesuaian(this.penyesuaianTersusCategory);
  //     case LayananType.BaPerpanjanganPembangunanTersus:
  //       return getAllTersusDocumentTypesForPerpanjanganPembangunan();
  //     case LayananType.BaPerpanjanganPengembanganTersus:
  //       return getAllTersusDocumentTypesForPerpanjanganPengembangan();
  //     case LayananType.BaPerpanjanganPengoperasianTersus:
  //       return getAllTersusDocumentTypesForPerpanjanganPengoperasian();
  //     default:
  //       return getAllTersusDocumentTypes();
  //   }
  // }
}