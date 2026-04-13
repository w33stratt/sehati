import { Component, Input, OnInit } from "@angular/core";
import { ControlContainer, FormBuilder, FormGroup, FormGroupDirective, Validators } from "@angular/forms";
import { createEblankoBerthingContributionServiceForm, EBLANKO_FORM_ATTRIBUTES, hasVesselArrivalDate, hasVesselDepartureDate, hasVesselOwner } from "../../eblanko-form";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";
import { EblankoBerthingSubCategory } from "@app/core/models/gen/eblankoBerthingSubCategory";

@Component({
    selector: 'app-eblanko-berthing-contribution-service-form',
    templateUrl: './eblanko-berthing-contribution-service-form.component.html',
    styleUrls: ['./eblanko-berthing-contribution-service-form.component.less'],
    viewProviders: [{
        provide: ControlContainer,
        useExisting: FormGroupDirective
    }],
})
export class EblankoBerthingContributionServiceFormComponent implements OnInit {
    @Input() eblankoForm: FormGroup;
    EblankoBerthingSubCategory = EblankoBerthingSubCategory;

    formGroupName = EBLANKO_FORM_ATTRIBUTES.berthingContributionService;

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
        this.eblankoForm.setControl(this.formGroupName, createEblankoBerthingContributionServiceForm(this.formBuilder));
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
            'subCategory',
        ], category === EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal);
    }
}