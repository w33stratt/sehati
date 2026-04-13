import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { Subject } from "rxjs";
import { EblankoWaterwayUsageServiceInfo } from "@app/core/models/gen/eblankoWaterwayUsageServiceInfo";
import { createEblankoWaterwayUsageServiceInfoForm } from "../../../eblanko-form";

@Component({
    selector: 'app-eblanko-waterway-usage-service-info-form',
    templateUrl: './eblanko-waterway-usage-service-info-form.component.html',
    styleUrls: ['./eblanko-waterway-usage-service-info-form.component.less']
})
export class EblankoWaterwayUsageServiceInfoFormComponent {
    destroyed$: Subject<void> = new Subject();

    @Input() data: EblankoWaterwayUsageServiceInfo;
    @Output() dataSave: EventEmitter<EblankoWaterwayUsageServiceInfo> = new EventEmitter();

    form: FormGroup;

    constructor(
        private formBuilder: FormBuilder,
    ) { }

    ngOnInit(): void {
        this.form = this.createForm(this.formBuilder);
        this.data && this.form.patchValue(this.data);
    }

    ngOnDestroy(): void {
        this.destroyed$.next();
        this.destroyed$.complete();
    }

    get f() {
        return this.form.controls;
    }

    createForm(formBuilder: FormBuilder): FormGroup {
        let form = createEblankoWaterwayUsageServiceInfoForm(formBuilder);

        return form;
    }

    onSave(): void {
        validateAllFormFields(this.form);
        if (this.form.invalid) {
            return;
        }

        this.dataSave.emit(this.form.value);
    }

    onCancel(): void {
        this.dataSave.emit(null);
    }
}