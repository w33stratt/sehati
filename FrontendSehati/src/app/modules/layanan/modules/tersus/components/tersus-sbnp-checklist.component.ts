import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { Tersus } from "@app/core/models/gen/tersus";

@Component({
    selector: 'app-tersus-sbnp-checklist',
    templateUrl: './tersus-sbnp-checklist.component.html',
    styleUrls: ['./tersus-sbnp-checklist.component.less']
})
export class TersusSbnpChecklistComponent implements OnInit, OnChanges {
    @Input() sbnpFacilities: string[];

    @Output() onChanges: EventEmitter<boolean> = new EventEmitter();

    checklistForm: FormGroup;
    isAllChecked: boolean = false;

    constructor(
        private formBuilder: FormBuilder,
    ) { }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes.sbnpFacilities) {
            this.constructChecklistForm();
        }
    }

    ngOnInit(): void {
        // listen to sbnpFacilities changes
        this.constructChecklistForm();
    }

    constructChecklistForm(): void {
        // create list of checkboxes based on tersus.sbnpFacilities { string[] }
        this.checklistForm = this.formBuilder.group({
            sbnpFacilitiesChecklists: this.formBuilder.array(this.sbnpFacilities.map(() => false))
        });

        // listen to checklistForm changes
        this.checklistForm.valueChanges.subscribe(() => {
            this.isAllChecked = this.checklistForm.value.sbnpFacilitiesChecklists.every((isChecked: boolean) => isChecked);
            this.onChanges.emit(this.isAllChecked);
        });
    }

    get checkboxesFormArray() {
        return this.checklistForm.get('sbnpFacilitiesChecklists') as FormArray;
    }
}