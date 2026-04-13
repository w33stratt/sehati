import { Component, Input, OnInit } from "@angular/core";
import { ControlContainer, FormBuilder, FormGroup, FormGroupDirective, Validators } from "@angular/forms";
import { createEblankoCargoServiceForm, EBLANKO_FORM_ATTRIBUTES, hasCargoService } from "../../eblanko-form";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";

@Component({
    selector: 'app-eblanko-cargo-service-form',
    templateUrl: './eblanko-cargo-service-form.component.html',
    styleUrls: ['./eblanko-cargo-service-form.component.less'],
    viewProviders: [{
        provide: ControlContainer,
        useExisting: FormGroupDirective
    }],
})
export class EblankoCargoServiceFormComponent implements OnInit {
    @Input() eblankoForm: FormGroup;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.cargoService;

    hasCargoService= hasCargoService;

    constructor(
        private formBuilder: FormBuilder
    ) {
    }

    ngOnInit(): void {
        this.createForm();

        this.f.category.valueChanges.subscribe((category: EblankoCategory) => {
            this.setValidations(category);
          });
    }

    get f() {
        return this.eblankoForm.controls;
    }

    createForm(): void {
        this.eblankoForm.setControl(this.formGroupName, createEblankoCargoServiceForm(this.formBuilder));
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
            'cargoName',
            'stackingStartDate',
            'stackingEndDate',
        ], 
        !!(category & this.hasCargoService)
        );
    }
}