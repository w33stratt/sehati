import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { EblankoCargoServiceInfo } from "@app/core/models/gen/eblankoCargoServiceInfo";
import { EBLANKO_FORM_ATTRIBUTES } from "../../../eblanko-form";

@Component({
    selector: 'app-eblanko-cargo-service-info-list',
    templateUrl: './eblanko-cargo-service-info-list.component.html',
    styleUrls: ['./eblanko-cargo-service-info-list.component.less']
})
export class EblankoCargoServiceInfoListComponent {
    @Input() eblankoForm: FormGroup;
    @Input() title: string;
    @Input() readOnly: boolean = false;
    @Output() dataChange: EventEmitter<EblankoCargoServiceInfo[]> = new EventEmitter();

    selectedData: EblankoCargoServiceInfo;
    selectedDataIndex: number;
    isModalVisible: boolean = false;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.cargoServiceInfos;

    constructor(private formBuilder: FormBuilder) { }

    ngOnInit(): void {
        this.eblankoForm.setControl(
            this.formGroupName, 
            this.formBuilder.array([])
        );
    }

    get cargoServiceInfoArray(): FormArray {
        return this.eblankoForm.get(this.formGroupName) as FormArray;
    }

    add(): void {
        this.selectedData = null;
        this.selectedDataIndex = -1;
        this.showModal();
    }
    
    editAt(index: number): void {
        this.selectedData = this.cargoServiceInfoArray.at(index).value;
        this.selectedDataIndex = index;
        this.showModal();
    }
    
    deleteAt(index: number): void {
        this.cargoServiceInfoArray.removeAt(index);
        this.emitDataChange();
    }
    
    onDataSave(data: EblankoCargoServiceInfo): void {
        if (!data) {
            this.closeModal();
            return;
        }

        if (this.selectedDataIndex > -1) {
            this.cargoServiceInfoArray.at(this.selectedDataIndex).setValue(data);
        } else {
            this.cargoServiceInfoArray.push(this.formBuilder.group(data));
        }

        this.emitDataChange();
        this.closeModal();
    }

    private emitDataChange(): void {
        this.dataChange.emit(this.cargoServiceInfoArray.value);
    }

    showModal(): void {
        this.isModalVisible = true;
    }

    closeModal(): void {
        this.isModalVisible = false;
    }
}
