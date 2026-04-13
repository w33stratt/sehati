import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { Tuks } from "@app/core/models/gen/tuks";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";
import { UpdatePortAuthorityFormDto } from "@app/core/models/gen/updatePortAuthorityFormDto";
import { TuksService } from "@app/core/services/sehati/tuks.service";
import { getAllTuksDocumentTypes } from "@app/modules/layanan/configs/tuks/tuks-document.config";
import { ReplaySubject, Subject } from "rxjs";
import { EnableTuksPropertyForPortAuthority, createTuksForm } from "./tuks-form";

@Component({
  selector: "app-tuks-port-authority-form",
  templateUrl: "./tuks-port-authority-form.component.html",
  styleUrls: ["./tuks-port-authority-form.component.less"],
})
export class TuksPortAuthorityFormComponent implements OnInit, OnDestroy {
  @Input() tuksId: number;
  @Input() tuksDocumentTypes: TuksDocumentType[] = [];
  @Output() updatePortAuthorityForm: EventEmitter<UpdatePortAuthorityFormDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  tuksForm: FormGroup;

  updateTuks$: ReplaySubject<Tuks> = new ReplaySubject(1);
  tuksEnabledProperty: number = EnableTuksPropertyForPortAuthority;

  isSubmitting: boolean = false;
  isSidebarVisible: boolean = false;
  sourceTuks: Tuks;

  constructor(
    private formBuilder: FormBuilder,
    private tuksService: TuksService,
  ) { }

  ngOnInit(): void {
    this.tuksForm = createTuksForm(this.formBuilder);
    this.tuksId && this.fetch(this.tuksId);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.tuksForm.controls; }

  fetch(tuksId: number): void {
    this.tuksService
      .getAsync(tuksId, { queryType: 'full' })
      .subscribe(tuks => {
        this.tuksForm.patchValue(tuks);
        this.updateTuks$.next(tuks);
        this.sourceTuks = JSON.parse(JSON.stringify(tuks));
      });
  }


  onSubmit(): void {
    validateAllFormFields(this.tuksForm);
    if (this.tuksForm.invalid)
      return;
    
    this.isSubmitting = true;  

    this.updatePortAuthorityForm.emit(this.tuksForm.value);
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
}