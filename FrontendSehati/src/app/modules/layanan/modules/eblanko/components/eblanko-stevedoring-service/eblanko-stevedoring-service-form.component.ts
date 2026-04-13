import { Component, Input, OnInit } from "@angular/core";
import { ControlContainer, FormBuilder, FormGroup, FormGroupDirective, Validators } from "@angular/forms";
import { createEblankoStevedoringServiceForm, EBLANKO_FORM_ATTRIBUTES } from "../../eblanko-form";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";
import { EblankoBerthingLocation } from "@app/core/models/gen/eblankoBerthingLocation";

@Component({
    selector: 'app-eblanko-stevedoring-service-form',
    templateUrl: './eblanko-stevedoring-service-form.component.html',
    styleUrls: ['./eblanko-stevedoring-service-form.component.less'],
    viewProviders: [{
        provide: ControlContainer,
        useExisting: FormGroupDirective
    }],
})
export class EblankoStevedoringServiceFormComponent implements OnInit {
    @Input() eblankoForm: FormGroup;
    
    formGroupName = EBLANKO_FORM_ATTRIBUTES.stevedoringService;
    EblankoBerthingLocation = EblankoBerthingLocation;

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
        this.eblankoForm.setControl(this.formGroupName, createEblankoStevedoringServiceForm(this.formBuilder));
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
            'startDate',
            'endDate',
            'berthingLocation',
        ], category === EblankoCategory.JasaBongkarMuat);
    }
}