import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { EblankoStevedoringService } from "@app/core/models/gen/eblankoStevedoringService";
import { Subject } from "rxjs";
import { createEblankoStevedoringServiceInfoForm } from "../../../eblanko-form";
import { EblankoCargoClassification } from "@app/core/models/gen/eblankoCargoClassification";

@Component({
    selector: 'app-eblanko-stevedoring-service-info-form',
    templateUrl: './eblanko-stevedoring-service-info-form.component.html',
    styleUrls: ['./eblanko-stevedoring-service-info-form.component.less']
})
export class EblankoStevedoringServiceInfoFormComponent {
    destroyed$: Subject<void> = new Subject();

    @Input() data: EblankoStevedoringService;
    @Output() dataSave: EventEmitter<EblankoStevedoringService> = new EventEmitter();
    EblankoCargoClassification = EblankoCargoClassification;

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
        let form = createEblankoStevedoringServiceInfoForm(formBuilder);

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