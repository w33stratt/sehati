import { Component, Input, OnChanges, OnInit, SimpleChanges } from "@angular/core";
import { ControlContainer, FormBuilder, FormControl, FormGroup, FormGroupDirective, Validators } from "@angular/forms";
import { createEblankoVesselForm, EBLANKO_FORM_ATTRIBUTES, hasVesselArrivalDate, hasVesselDepartureDate, hasVesselGrossTonnage, hasVesselOwner, hasVesselLengthOverall, hasVesselPortOfOrigin, hasVesselVoyageType, hasVesselCallSign, hasVesselFlag, hasVessel, hasVesselPortOfDestination } from "../../eblanko-form";
import { Eblanko } from "@app/core/models/gen/eblanko";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";
import { EblankoVesselVoyageType } from "@app/core/models/gen/eblankoVesselVoyageType";

@Component({
  selector: 'app-eblanko-vessel-form',
  templateUrl: './eblanko-vessel-form.component.html',
  styleUrls: ['./eblanko-vessel-form.component.less'],
  viewProviders: [{
    provide: ControlContainer,
    useExisting: FormGroupDirective
  }],
})
export class EblankoVesselFormComponent implements OnInit {
  @Input() eblankoForm: FormGroup;

  vesselForm: FormGroup;
  EblankoVesselVoyageType = EblankoVesselVoyageType;

  hasVessel = hasVessel;
  hasVesselOwner = hasVesselOwner;
  hasVesselPortOfOrigin = hasVesselPortOfOrigin;
  hasVesselPortOfDestination = hasVesselPortOfDestination;
  hasVesselArrivalDate = hasVesselArrivalDate;
  hasVesselDepartureDate = hasVesselDepartureDate;
  hasVesselGrossTonnage = hasVesselGrossTonnage;
  hasVesselLengthOverall = hasVesselLengthOverall;
  hasVesselVoyageType = hasVesselVoyageType;

  hasVesselFlag = hasVesselFlag;
  hasVesselCallSign = hasVesselCallSign;
  
  formGroupName = EBLANKO_FORM_ATTRIBUTES.vessel;

  constructor(
    private formBuilder: FormBuilder
  ) {
  }

  ngOnInit(): void {
    this.vesselForm = this.createVesselForm(this.formBuilder);

    // subscribe to category changes
    this.f.category.valueChanges.subscribe((category: EblankoCategory) => {
      this.toggleVesselForm(category);
    });
  }

  get f() {
    return this.eblankoForm.controls;
  }

  createVesselForm(formBuilder: FormBuilder): FormGroup {
    let form = createEblankoVesselForm(formBuilder);
    this.eblankoForm.addControl(this.formGroupName, createEblankoVesselForm(this.formBuilder));
    this.toggleVesselForm(this.f.category.value);
    return form;
  }

  toggleVesselForm(category: EblankoCategory): void {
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
      'name',
    ],
      !!(category & this.hasVessel)
    );

    toggleControls([
      'pkkNumber',
    ],
      !!(category & this.hasVessel)
    );

    toggleControls([
      'owner',
    ],
      !!(category & this.hasVesselOwner)
    );

    toggleControls([
      'grossTonnage',
    ],
      !!(category & this.hasVesselGrossTonnage)
    );

    toggleControls([
      'lengthOverall',
    ],
      !!(category & this.hasVesselLengthOverall)
    );

    toggleControls([
      'portOfOrigin',
    ],
      !!(category & this.hasVesselPortOfOrigin)
    );

    
    toggleControls([
      'portOfDestination',
    ],
      !!(category & this.hasVesselPortOfDestination)
    );

    toggleControls([
      'arrivalDate',
    ],
      !!(category & this.hasVesselArrivalDate)
    );

    toggleControls([
      'departureDate',
    ],
      !!(category & this.hasVesselDepartureDate)
    );

    toggleControls([
      'voyageType',
    ],
      !!(category & this.hasVesselVoyageType)
    );

    toggleControls([
      'flag',
    ],
      !!(category & this.hasVesselFlag)
    );

    toggleControls([
      'callSign',
    ],
      !!(category & this.hasVesselCallSign)
    );
  }
}