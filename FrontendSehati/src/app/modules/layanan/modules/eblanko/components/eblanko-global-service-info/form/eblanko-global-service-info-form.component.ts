import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { EblankoGlobalServiceInfo } from "@app/core/models/gen/eblankoGlobalServiceInfo";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Subject } from "rxjs";
import { createEblankoGlobalServiceInfoForm } from "../../../eblanko-form";

@Component({
    selector: 'app-eblanko-global-service-info-form',
    templateUrl: './eblanko-global-service-info-form.component.html',
    styleUrls: ['./eblanko-global-service-info-form.component.less']
})
export class EblankoGlobalServiceInfoFormComponent {
    destroyed$: Subject<void> = new Subject();

    @Input() data: EblankoGlobalServiceInfo;
    @Output() dataSave: EventEmitter<EblankoGlobalServiceInfo> = new EventEmitter();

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
        let form = createEblankoGlobalServiceInfoForm(formBuilder);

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