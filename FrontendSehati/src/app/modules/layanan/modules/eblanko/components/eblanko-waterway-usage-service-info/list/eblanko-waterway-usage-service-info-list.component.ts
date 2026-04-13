import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { EBLANKO_FORM_ATTRIBUTES } from "../../../eblanko-form";
import { EblankoWaterwayUsageServiceInfo } from "@app/core/models/gen/eblankoWaterwayUsageServiceInfo";

@Component({
    selector: 'app-eblanko-waterway-usage-service-info-list',
    templateUrl: './eblanko-waterway-usage-service-info-list.component.html',
    styleUrls: ['./eblanko-waterway-usage-service-info-list.component.less']
})
export class EblankoWaterwayUsageServiceInfoListComponent {
    @Input() eblankoForm: FormGroup;
    @Input() title: string;
    @Input() readOnly: boolean = false;
    @Output() dataChange: EventEmitter<EblankoWaterwayUsageServiceInfo[]> = new EventEmitter();

    selectedData: EblankoWaterwayUsageServiceInfo;
    selectedDataIndex: number;
    isModalVisible: boolean = false;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.waterwayUsageServiceInfos;

    constructor(private formBuilder: FormBuilder) { }

    ngOnInit(): void {
        this.eblankoForm.setControl(
            this.formGroupName, 
            this.formBuilder.array([])
        );
    }

    get WaterwayUsageServiceInfoArray(): FormArray {
        return this.eblankoForm.get(this.formGroupName) as FormArray;
    }

    add(): void {
        this.selectedData = null;
        this.selectedDataIndex = -1;
        this.showModal();
    }
    
    editAt(index: number): void {
        this.selectedData = this.WaterwayUsageServiceInfoArray.at(index).value;
        this.selectedDataIndex = index;
        this.showModal();
    }
    
    deleteAt(index: number): void {
        this.WaterwayUsageServiceInfoArray.removeAt(index);
        this.emitDataChange();
    }
    
    onDataSave(data: EblankoWaterwayUsageServiceInfo): void {
        if (!data) {
            this.closeModal();
            return;
        }

        if (this.selectedDataIndex > -1) {
            this.WaterwayUsageServiceInfoArray.at(this.selectedDataIndex).setValue(data);
        } else {
            this.WaterwayUsageServiceInfoArray.push(this.formBuilder.group(data));
        }

        this.emitDataChange();
        this.closeModal();
    }

    private emitDataChange(): void {
        this.dataChange.emit(this.WaterwayUsageServiceInfoArray.value);
    }

    showModal(): void {
        this.isModalVisible = true;
    }

    closeModal(): void {
        this.isModalVisible = false;
    }
}
