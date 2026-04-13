import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { Tersus } from "@app/core/models/gen/tersus";
import { TersusService } from "@app/core/services/sehati/tersus.service";
import { ReplaySubject, Subject } from "rxjs";
import { EnableTersusPropertyForNavigationDistrict, createTersusForm, createTersusNavigationDistrictForm } from "./tersus-form";
import { TersusDocumentType } from "@app/core/models/gen/tersusDocumentType";

@Component({
  selector: "app-tersus-navigation-district-form",
  templateUrl: "./tersus-navigation-district-form.component.html",
  styleUrls: ["./tersus-navigation-district-form.component.less"],
})
export class TersusNavigationDistrictFormComponent implements OnInit, OnDestroy {
  @Input() tersudId: number;
  @Output() updateNavigationDistrictForm: EventEmitter<Tersus> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  tersusForm: FormGroup;

  updateTersus$: ReplaySubject<Tersus> = new ReplaySubject(1);
  tersusDocumentTypes: TersusDocumentType[] = [];
  tersusEnabledProperty: number = EnableTersusPropertyForNavigationDistrict;

  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;
  sourceTersus: Tersus;

  constructor(
    private formBuilder: FormBuilder,
    private tersusService: TersusService,
  ) { }

  ngOnInit(): void {
    this.tersusForm = createTersusNavigationDistrictForm(this.formBuilder);
    this.tersudId && this.fetch(this.tersudId);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.tersusForm.controls; }

  fetch(id: number): void {
    this.tersusService
      .getAsync(id, { queryType: 'full' })
      .subscribe(tersus => {
        this.tersusForm.patchValue(tersus);
        this.updateTersus$.next(tersus);

        this.sourceTersus = JSON.parse(JSON.stringify(tersus));
      });
  }

  onSbnpFacilitiesChange(facilities: string[]): void {
    this.tersusForm.get('sbnpFacilities').patchValue(facilities);
  }

  onSubmit(): void {
    validateAllFormFields(this.tersusForm)
    if (this.tersusForm.invalid)
      return;

    this.isSubmitting = true;
    this.updateNavigationDistrictForm.emit(this.tersusForm.value);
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