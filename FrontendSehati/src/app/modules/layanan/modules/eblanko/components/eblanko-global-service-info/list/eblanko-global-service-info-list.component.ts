import { Component, ElementRef, EventEmitter, Input, Output, ViewChild, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { EblankoGlobalServiceInfo } from "@app/core/models/gen/eblankoGlobalServiceInfo";
import { EBLANKO_FORM_ATTRIBUTES } from "../../../eblanko-form";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { GlobalSErviceInfoImport } from "../../../helpers/global-service-info-import";
import { generatePaymentFromPaymentDetails, getTariffCodeByEblankoCategory } from "../../../helpers/pnbp-tariff";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";
import { TariffService } from "@app/core/services/sehati/tariff.service";
import { Tariff } from "@app/core/models/gen/tariff";
import { PaymentDetail } from "@app/core/models/gen/paymentDetail";
import { Payment } from "@app/core/models/gen/payment";

@Component({
    selector: 'app-eblanko-global-service-info-list',
    templateUrl: './eblanko-global-service-info-list.component.html',
    styleUrls: ['./eblanko-global-service-info-list.component.less']
})
export class EblankoGlobalServiceInfoListComponent implements OnInit {
    @Input() eblankoForm: FormGroup;
    @Input() title: string;
    @Input() readOnly: boolean = false;
    @Output() dataChange: EventEmitter<EblankoGlobalServiceInfo[]> = new EventEmitter();

    selectedData: EblankoGlobalServiceInfo;
    selectedDataIndex: number;
    isModalVisible: boolean = false;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.globalServiceInfos;

    @ViewChild('importFileInput') importFileInput: ElementRef;

    totalFee: number = 0;
    totalFivePercentFee: number = 0;

    constructor(
        private formBuilder: FormBuilder,
        private notification: NzNotificationService,
        private tariffService: TariffService,
    ) { }

    ngOnInit(): void {
        this.eblankoForm.setControl(
            this.formGroupName,
            this.formBuilder.array([])
        );

        this.setupListeners();
    }

    setupListeners(): void {
        this.eblankoForm.get(this.formGroupName).valueChanges.subscribe(() => {
            this.calculateTotalFee();
        });
    }

    get globalServiceInfoArray(): FormArray {
        return this.eblankoForm.get(this.formGroupName) as FormArray;
    }

    add(): void {

        this.selectedData = null;
        this.selectedDataIndex = -1;
        this.showModal();
    }

    editAt(index: number): void {
        this.selectedData = this.globalServiceInfoArray.at(index).value;
        this.selectedDataIndex = index;
        this.showModal();
    }

    deleteAt(index: number): void {
        this.globalServiceInfoArray.removeAt(index);
        this.emitDataChange();
    }

    onDataSave(data: EblankoGlobalServiceInfo): void {
        if (!data) {
            this.closeModal();
            return;
        }

        if (this.selectedDataIndex > -1) {
            this.globalServiceInfoArray.at(this.selectedDataIndex).setValue(data);
        } else {
            this.globalServiceInfoArray.push(this.formBuilder.group(data));
        }

        this.emitDataChange();
        this.closeModal();
    }

    showModal(): void {
        this.isModalVisible = true;
    }

    closeModal(): void {
        this.isModalVisible = false;
    }

    importFromExcel(): void {

        this.importFileInput.nativeElement.click();
    }

    async onImportFileSelected(event: any) {
        let file: File = event.target.files[0];
        const berthingImport = new GlobalSErviceInfoImport(file);
        let results: EblankoGlobalServiceInfo[] = [];
        try {
            results = await berthingImport.import();
        } catch (e) {
            this.notification.error(null, e.message);
            return;
        }
        if (results.length > 0) {
            results.forEach((info) => {
                this.globalServiceInfoArray.push(this.formBuilder.group(info));
            });
            this.generatePnbpFromServiceInfo(results);
            this.emitDataChange();
        }
    }

    validateServiceInfo(serviceInfo: EblankoGlobalServiceInfo): boolean {
        if (!serviceInfo.vehicleType) {
            return false;
        }

        return true;
    }


    downloadExcel() {

        let fileUrl = '3_Format Kontribusi Pelayanan Jasa Parkir.xlsx';

        const link = document.createElement('a');
        link.href = 'assets/excel/' + fileUrl;
        link.download = fileUrl;
        link.click();
    }

    private emitDataChange(): void {
        this.dataChange.emit(this.globalServiceInfoArray.value);
    }

    private calculateTotalFee(): void {
        if (!this.globalServiceInfoArray.value) return;

        this.totalFee = this.globalServiceInfoArray.value.reduce((acc, val) => acc + Number(val.parkingFee), 0);
        this.totalFivePercentFee = this.globalServiceInfoArray.value.reduce((acc, val) => acc + Number(val.fivePercentParkingFee), 0);
    }

    private generatePnbpFromServiceInfo(serviceInfos: EblankoGlobalServiceInfo[]): any {
        const tariffCode = getTariffCodeByEblankoCategory(EblankoCategory.Global);

        this.tariffService.getByCode(tariffCode).subscribe((tariff) => {
            const useNominal = tariff.percentage == 0;

            const calculateTotal = (tariff: Tariff, volume: number): number => {
                let nominal = tariff.nominal;
                let percentage = tariff.percentage;

                let exchangeRate = 1;

                let totalInNumber = 0;
                if (useNominal) {
                    totalInNumber = volume * nominal * exchangeRate;
                } else {
                    totalInNumber = volume * (percentage / 100) * exchangeRate;
                }

                return Math.round(totalInNumber);
            }

            let totalVolume = 0;
            let total = 0;
            serviceInfos.forEach((serviceInfo) => {
                
                totalVolume += serviceInfo.parkingFee;
                total += calculateTotal(tariff, serviceInfo.parkingFee);
            });
            
            const paymentDetails: PaymentDetail[] = [{
                id: 0,
                volume: totalVolume,
                total: total,
                exchangeRate: 1,
                tariff: tariff,
                fkTariffId: tariff.id,
                unit: tariff.unit,
            }];

            const existingPaymentDetails = this.eblankoForm.get('paymentDetails').value;

            if (existingPaymentDetails.length > 0) {
                paymentDetails.push(...existingPaymentDetails);
            }

            const payment: Payment = generatePaymentFromPaymentDetails(paymentDetails);
            this.eblankoForm.get('payment').patchValue(payment);
            this.eblankoForm.get('paymentDetails').patchValue(paymentDetails);
        });
    }
}
