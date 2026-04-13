import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { Tuks } from "@app/core/models/gen/tuks";
import { TuksService } from "@app/core/services/sehati/tuks.service";
import { ReplaySubject, Subject } from "rxjs";
import { EnableTuksPropertyForNavigationDistrict, createTuksForm, createTuksNavigationDistrictForm } from "./tuks-form";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";

@Component({
  selector: "app-tuks-navigation-district-form",
  templateUrl: "./tuks-navigation-district-form.component.html",
  styleUrls: ["./tuks-navigation-district-form.component.less"],
})
export class TuksNavigationDistrictFormComponent implements OnInit, OnDestroy {
  @Input() tersudId: number;
  @Output() updateNavigationDistrictForm: EventEmitter<Tuks> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  tuksForm: FormGroup;

  updateTuks$: ReplaySubject<Tuks> = new ReplaySubject(1);
  tuksDocumentTypes: TuksDocumentType[] = [];
  tuksEnabledProperty: number = EnableTuksPropertyForNavigationDistrict;

  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;
  sourceTuks: Tuks;
  
  constructor(
    private formBuilder: FormBuilder,
    private tuksService: TuksService,
  ) { }

  ngOnInit(): void {
    this.tuksForm = createTuksNavigationDistrictForm(this.formBuilder);
    this.tersudId && this.fetch(this.tersudId);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.tuksForm.controls; }

  fetch(id: number): void {
    this.tuksService
      .getAsync(id, { queryType: 'full' })
      .subscribe(tuks => {
        this.tuksForm.patchValue(tuks);
        this.updateTuks$.next(tuks);

        this.sourceTuks = JSON.parse(JSON.stringify(tuks));

      });
  }

  onSbnpFacilitiesChange(facilities: string[]): void {
    this.tuksForm.get('sbnpFacilities').patchValue(facilities);
  }

  onSubmit(): void {
    validateAllFormFields(this.tuksForm)
    if (this.tuksForm.invalid)
      return;
    this.isSubmitting = true;

    this.updateNavigationDistrictForm.emit(this.tuksForm.value);
  }

  onCancel(): void {
    this.updateNavigationDistrictForm.emit(null);
  }

  openSidebar(): void {
    this.isSidebarVisible = true;
  }

  closeSidebar(): void {
    this.isSidebarVisible = false;
  }
}