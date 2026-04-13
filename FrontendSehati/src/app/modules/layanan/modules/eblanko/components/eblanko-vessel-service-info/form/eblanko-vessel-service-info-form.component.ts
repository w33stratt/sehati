import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Subject } from "rxjs";
import { createEblankoCargoServiceInfoForm, createEblankoVesselServiceInfoForm } from "../../../eblanko-form";
import { EblankoCargoDestinationType } from "@app/core/models/gen/eblankoCargoDestinationType";
import { EblankoVesselServiceInfo } from "@app/core/models/gen/eblankoVesselServiceInfo";
import { EblankoVesselServiceType } from "@app/core/models/gen/eblankoVesselServiceType";

@Component({
    selector: 'app-eblanko-vessel-service-info-form',
    templateUrl: './eblanko-vessel-service-info-form.component.html',
    styleUrls: ['./eblanko-vessel-service-info-form.component.less']
})
export class EblankoVesselServiceInfoFormComponent {
    destroyed$: Subject<void> = new Subject();

    @Input() data: EblankoVesselServiceInfo;
    @Output() dataSave: EventEmitter<EblankoVesselServiceInfo> = new EventEmitter();

    form: FormGroup;

    EblankoCargoServiceType = EblankoVesselServiceType;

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
        let form = createEblankoVesselServiceInfoForm(formBuilder);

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