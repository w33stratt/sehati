import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { EblankoBerthingContributionServiceInfo } from "@app/core/models/gen/eblankoBerthingContributionServiceInfo";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Subject } from "rxjs";
import { createEblankoBerthingContributionServiceInfoForm } from "../../../eblanko-form";
import { EblankoBerthingContributionDestinationType } from "@app/core/models/gen/eblankoBerthingContributionDestinationType";

@Component({
    selector: 'app-eblanko-berthing-contribution-service-info-form',
    templateUrl: './eblanko-berthing-contribution-service-info-form.component.html',
    styleUrls: ['./eblanko-berthing-contribution-service-info-form.component.less']
})
export class EblankoBerthingContributionServiceInfoFormComponent {
    destroyed$: Subject<void> = new Subject();

    @Input() data: EblankoBerthingContributionServiceInfo;
    @Output() dataSave: EventEmitter<EblankoBerthingContributionServiceInfo> = new EventEmitter();

    form: FormGroup;

    EblankoBerthingContributionDestinationType = EblankoBerthingContributionDestinationType;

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
        let form = createEblankoBerthingContributionServiceInfoForm(formBuilder);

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