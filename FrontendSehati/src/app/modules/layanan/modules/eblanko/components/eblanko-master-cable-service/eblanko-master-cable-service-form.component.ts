import { Component, Input, OnInit } from "@angular/core";
import { ControlContainer, FormBuilder, FormGroup, FormGroupDirective } from "@angular/forms";
import { createEblankoMasterCableServiceForm, EBLANKO_FORM_ATTRIBUTES, hasMasterCableService } from "../../eblanko-form";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";

@Component({
    selector: 'app-eblanko-master-cable-service-form',
    templateUrl: './eblanko-master-cable-service-form.component.html',
    styleUrls: ['./eblanko-master-cable-service-form.component.less'],
    viewProviders: [{
        provide: ControlContainer,
        useExisting: FormGroupDirective
    }],
})
export class EblankoMasterCableServiceFormComponent implements OnInit {
    @Input() eblankoForm: FormGroup;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.masterCableService;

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
        this.eblankoForm.setControl(this.formGroupName, createEblankoMasterCableServiceForm(this.formBuilder));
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
            'berthingStartDate',
            'position',
            'sentDate',
            'captainNews'
        ], category === EblankoCategory.JasaMasterKabel);
    }
}