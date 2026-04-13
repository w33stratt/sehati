import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { EblankoCargoServiceInfo } from "@app/core/models/gen/eblankoCargoServiceInfo";
import { EblankoCargoServiceType } from "@app/core/models/gen/eblankoCargoServiceType";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Subject } from "rxjs";
import { createEblankoCargoServiceInfoForm } from "../../../eblanko-form";
import { EblankoCargoDestinationType } from "@app/core/models/gen/eblankoCargoDestinationType";

@Component({
    selector: 'app-eblanko-cargo-service-info-form',
    templateUrl: './eblanko-cargo-service-info-form.component.html',
    styleUrls: ['./eblanko-cargo-service-info-form.component.less']
})
export class EblankoCargoServiceInfoFormComponent {
    destroyed$: Subject<void> = new Subject();

    @Input() data: EblankoCargoServiceInfo;
    @Output() dataSave: EventEmitter<EblankoCargoServiceInfo> = new EventEmitter();

    form: FormGroup;

    EblankoCargoServiceType = EblankoCargoServiceType;
    EblankoCargoDestinationType = EblankoCargoDestinationType;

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
        let form = createEblankoCargoServiceInfoForm(formBuilder);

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