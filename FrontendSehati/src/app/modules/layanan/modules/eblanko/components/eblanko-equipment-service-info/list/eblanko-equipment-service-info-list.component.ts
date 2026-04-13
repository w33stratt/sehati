import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { EBLANKO_FORM_ATTRIBUTES } from "../../../eblanko-form";
import { EblankoEquipmentServiceInfo } from "@app/core/models/gen/eblankoEquipmentServiceInfo";

@Component({
    selector: 'app-eblanko-equipment-service-info-list',
    templateUrl: './eblanko-equipment-service-info-list.component.html',
    styleUrls: ['./eblanko-equipment-service-info-list.component.less']
})
export class EblankoEquipmentServiceInfoListComponent {
    @Input() eblankoForm: FormGroup;
    @Input() title: string;
    @Input() readOnly: boolean = false;
    @Output() dataChange: EventEmitter<EblankoEquipmentServiceInfo[]> = new EventEmitter();

    selectedData: EblankoEquipmentServiceInfo;
    selectedDataIndex: number;
    isModalVisible: boolean = false;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.equipmentServiceInfos;

    constructor(private formBuilder: FormBuilder) { }

    ngOnInit(): void {
        this.eblankoForm.setControl(
            this.formGroupName, 
            this.formBuilder.array([])
        );
    }

    get equipmentServiceInfoArray(): FormArray {
        return this.eblankoForm.get(this.formGroupName) as FormArray;
    }

    add(): void {
        this.selectedData = null;
        this.selectedDataIndex = -1;
        this.showModal();
    }
    
    editAt(index: number): void {
        this.selectedData = this.equipmentServiceInfoArray.at(index).value;
        this.selectedDataIndex = index;
        this.showModal();
    }
    
    deleteAt(index: number): void {
        this.equipmentServiceInfoArray.removeAt(index);
        this.emitDataChange();
    }
    
    onDataSave(data: EblankoEquipmentServiceInfo): void {
        if (!data) {
            this.closeModal();
            return;
        }

        if (this.selectedDataIndex > -1) {
            this.equipmentServiceInfoArray.at(this.selectedDataIndex).setValue(data);
        } else {
            this.equipmentServiceInfoArray.push(this.formBuilder.group(data));
        }

        this.emitDataChange();
        this.closeModal();
    }

    private emitDataChange(): void {
        this.dataChange.emit(this.equipmentServiceInfoArray.value);
    }

    showModal(): void {
        this.isModalVisible = true;
    }

    closeModal(): void {
        this.isModalVisible = false;
    }
}
