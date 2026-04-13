import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { EblankoSbnpServiceInfo } from "@app/core/models/gen/eblankoSbnpServiceInfo";
import { EBLANKO_FORM_ATTRIBUTES } from "../../../eblanko-form";

@Component({
    selector: 'app-eblanko-sbnp-service-info-list',
    templateUrl: './eblanko-sbnp-service-info-list.component.html',
    styleUrls: ['./eblanko-sbnp-service-info-list.component.less']
})
export class EblankoSbnpServiceInfoListComponent {
    @Input() eblankoForm: FormGroup;
    @Input() title: string;
    @Input() readOnly: boolean = false;
    @Output() dataChange: EventEmitter<EblankoSbnpServiceInfo[]> = new EventEmitter();

    selectedData: EblankoSbnpServiceInfo;
    selectedDataIndex: number;
    isModalVisible: boolean = false;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.sbnpServiceInfos;

    constructor(private formBuilder: FormBuilder) { }

    ngOnInit(): void {
        this.eblankoForm.setControl(
            this.formGroupName, 
            this.formBuilder.array([])
        );
    }

    get sbnpServiceInfoArray(): FormArray {
        return this.eblankoForm.get(this.formGroupName) as FormArray;
    }

    add(): void {
        this.selectedData = null;
        this.selectedDataIndex = -1;
        this.showModal();
    }
    
    editAt(index: number): void {
        this.selectedData = this.sbnpServiceInfoArray.at(index).value;
        this.selectedDataIndex = index;
        this.showModal();
    }
    
    deleteAt(index: number): void {
        this.sbnpServiceInfoArray.removeAt(index);
        this.emitDataChange();
    }
    
    onDataSave(data: EblankoSbnpServiceInfo): void {
        if (!data) {
            this.closeModal();
            return;
        }

        if (this.selectedDataIndex > -1) {
            this.sbnpServiceInfoArray.at(this.selectedDataIndex).setValue(data);
        } else {
            this.sbnpServiceInfoArray.push(this.formBuilder.group(data));
        }

        this.emitDataChange();
        this.closeModal();
    }

    private emitDataChange(): void {
        this.dataChange.emit(this.sbnpServiceInfoArray.value);
    }

    showModal(): void {
        this.isModalVisible = true;
    }

    closeModal(): void {
        this.isModalVisible = false;
    }
}
