import { Component, Input, OnInit } from "@angular/core";
import { ControlContainer, FormBuilder, FormGroup, FormGroupDirective, Validators } from "@angular/forms";
import { createEblankoGlobalServiceForm, EBLANKO_FORM_ATTRIBUTES } from "../../eblanko-form";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";

@Component({
    selector: 'app-eblanko-global-service-form',
    templateUrl: './eblanko-global-service-form.component.html',
    styleUrls: ['./eblanko-global-service-form.component.less'],
    viewProviders: [{
        provide: ControlContainer,
        useExisting: FormGroupDirective
    }],
})
export class EblankoGlobalServiceFormComponent implements OnInit {
    @Input() eblankoForm: FormGroup;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.globalService;

    constructor(
        private formBuilder: FormBuilder
    ) {
    }

    ngOnInit(): void {
        this.createForm();

        if (this.eblankoForm) {
            //set listener to category
            this.eblankoForm.get('category').valueChanges.subscribe((value) => {
                this.setValidations(value);
            });
        }
    }

    get f() {
        return this.eblankoForm.controls;
    }

    createForm(): void {
        this.eblankoForm.setControl(this.formGroupName, createEblankoGlobalServiceForm(this.formBuilder));
    }

    setValidations(category: EblankoCategory): void {
        let toggleControls = (controls: string[], enable: boolean) => {
            controls.forEach((control) => {
                if (enable) {
                    this.f[this.formGroupName].get(control).enable({ emitEvent: false });
                } else {
                    this.f[this.formGroupName].get(control).disable({ emitEvent: false });
                }
            });
        };

        toggleControls([
            'payerName',
            'payerNpwp',
            'payerPhoneNumber',
            'payerAddress',
        ], category === EblankoCategory.Global);
    }
}