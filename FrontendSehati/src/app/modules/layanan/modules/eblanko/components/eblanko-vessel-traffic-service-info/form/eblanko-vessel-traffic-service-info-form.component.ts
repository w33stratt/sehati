import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { EblankoVesselTrafficServiceInfo } from "@app/core/models/gen/eblankoVesselTrafficServiceInfo";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Subject } from "rxjs";
import { createEblankoVesselTrafficServiceInfoForm } from "../../../eblanko-form";

@Component({
    selector: 'app-eblanko-vessel-traffic-service-info-form',
    templateUrl: './eblanko-vessel-traffic-service-info-form.component.html',
    styleUrls: ['./eblanko-vessel-traffic-service-info-form.component.less']
})
export class EblankoVesselTrafficServiceInfoFormComponent {
    destroyed$: Subject<void> = new Subject();

    @Input() data: EblankoVesselTrafficServiceInfo;
    @Output() dataSave: EventEmitter<EblankoVesselTrafficServiceInfo> = new EventEmitter();

    form: FormGroup;

    constructor(
        private formBuilder: FormBuilder,
        private notification: NzNotificationService,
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
        let form = createEblankoVesselTrafficServiceInfoForm(formBuilder);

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