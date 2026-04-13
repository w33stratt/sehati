import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { EblankoPupServiceInfo } from "@app/core/models/gen/eblankoPupServiceInfo";
import { EBLANKO_FORM_ATTRIBUTES } from "../../../eblanko-form";

@Component({
    selector: 'app-eblanko-pup-service-info-list',
    templateUrl: './eblanko-pup-service-info-list.component.html',
    styleUrls: ['./eblanko-pup-service-info-list.component.less']
})
export class EblankoPupServiceInfoListComponent {
    @Input() eblankoForm: FormGroup;
    @Input() title: string;
    @Input() readOnly: boolean = false;
    @Output() dataChange: EventEmitter<EblankoPupServiceInfo[]> = new EventEmitter();

    selectedData: EblankoPupServiceInfo;
    selectedDataIndex: number;
    isModalVisible: boolean = false;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.pupServiceInfos;

    constructor(private formBuilder: FormBuilder) { }

    ngOnInit(): void {
        this.eblankoForm.setControl(
            this.formGroupName, 
            this.formBuilder.array([])
        );
    }

    get pupServiceInfoArray(): FormArray {
        return this.eblankoForm.get(this.formGroupName) as FormArray;
    }

    add(): void {
        this.selectedData = null;
        this.selectedDataIndex = -1;
        this.showModal();
    }
    
    editAt(index: number): void {
        this.selectedData = this.pupServiceInfoArray.at(index).value;
        this.selectedDataIndex = index;
        this.showModal();
    }
    
    deleteAt(index: number): void {
        this.pupServiceInfoArray.removeAt(index);
        this.emitDataChange();
    }
    
    onDataSave(data: EblankoPupServiceInfo): void {
        if (!data) {
            this.closeModal();
            return;
        }

        if (this.selectedDataIndex > -1) {
            this.pupServiceInfoArray.at(this.selectedDataIndex).setValue(data);
        } else {
            this.pupServiceInfoArray.push(this.formBuilder.group(data));
        }

        this.emitDataChange();
        this.closeModal();
    }

    private emitDataChange(): void {
        this.dataChange.emit(this.pupServiceInfoArray.value);
    }

    showModal(): void {
        this.isModalVisible = true;
    }

    closeModal(): void {
        this.isModalVisible = false;
    }
}
