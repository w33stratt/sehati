import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { Subject } from "rxjs";
import { createEblankoEquipmentServiceInfoForm } from "../../../eblanko-form";
import { EblankoEquipmentServiceInfo } from "@app/core/models/gen/eblankoEquipmentServiceInfo";

@Component({
    selector: 'app-eblanko-equipment-service-info-form',
    templateUrl: './eblanko-equipment-service-info-form.component.html',
    styleUrls: ['./eblanko-equipment-service-info-form.component.less']
})
export class EblankoEquipmentServiceInfoFormComponent {
    destroyed$: Subject<void> = new Subject();

    @Input() data: EblankoEquipmentServiceInfo;
    @Output() dataSave: EventEmitter<EblankoEquipmentServiceInfo> = new EventEmitter();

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
        let form = createEblankoEquipmentServiceInfoForm(formBuilder);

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