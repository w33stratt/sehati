import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { EblankoVesselTrafficServiceInfo } from "@app/core/models/gen/eblankoVesselTrafficServiceInfo";
import { EBLANKO_FORM_ATTRIBUTES } from "../../../eblanko-form";

@Component({
    selector: 'app-eblanko-vessel-traffic-service-info-list',
    templateUrl: './eblanko-vessel-traffic-service-info-list.component.html',
    styleUrls: ['./eblanko-vessel-traffic-service-info-list.component.less']
})
export class EblankoVesselTrafficServiceInfoListComponent {
    @Input() eblankoForm: FormGroup;
    @Input() title: string;
    @Input() readOnly: boolean = false;
    @Output() dataChange: EventEmitter<EblankoVesselTrafficServiceInfo[]> = new EventEmitter();

    selectedData: EblankoVesselTrafficServiceInfo;
    selectedDataIndex: number;
    isModalVisible: boolean = false;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.vesselTrafficServiceInfos;

    constructor(private formBuilder: FormBuilder) { }

    ngOnInit(): void {
        this.eblankoForm.setControl(
            this.formGroupName, 
            this.formBuilder.array([])
        );
    }

    get vesselTrafficServiceInfoArray(): FormArray {
        return this.eblankoForm.get(this.formGroupName) as FormArray;
    }

    add(): void {
        this.selectedData = null;
        this.selectedDataIndex = -1;
        this.showModal();
    }
    
    editAt(index: number): void {
        this.selectedData = this.vesselTrafficServiceInfoArray.at(index).value;
        this.selectedDataIndex = index;
        this.showModal();
    }
    
    deleteAt(index: number): void {
        this.vesselTrafficServiceInfoArray.removeAt(index);
        this.emitDataChange();
    }
    
    onDataSave(data: EblankoVesselTrafficServiceInfo): void {
        if (!data) {
            this.closeModal();
            return;
        }

        if (this.selectedDataIndex > -1) {
            this.vesselTrafficServiceInfoArray.at(this.selectedDataIndex).setValue(data);
        } else {
            this.vesselTrafficServiceInfoArray.push(this.formBuilder.group(data));
        }

        this.emitDataChange();
        this.closeModal();
    }

    private emitDataChange(): void {
        this.dataChange.emit(this.vesselTrafficServiceInfoArray.value);
    }

    showModal(): void {
        this.isModalVisible = true;
    }

    closeModal(): void {
        this.isModalVisible = false;
    }
}
