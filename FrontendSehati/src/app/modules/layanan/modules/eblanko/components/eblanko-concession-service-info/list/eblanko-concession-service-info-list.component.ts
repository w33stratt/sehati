import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { EBLANKO_FORM_ATTRIBUTES } from "../../../eblanko-form";
import { EblankoConcessionServiceInfo } from "@app/core/models/gen/eblankoConcessionServiceInfo";
import { ConcessionServiceInfoImport } from "../../../helpers/concession-service-info-import";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { generatePaymentFromPaymentDetails, getTariffCodeByEblankoCategory } from "../../../helpers/pnbp-tariff";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";
import { TariffService } from "@app/core/services/sehati/tariff.service";
import { Tariff } from "@app/core/models/gen/tariff";
import { PaymentDetail } from "@app/core/models/gen/paymentDetail";
import { Payment } from "@app/core/models/gen/payment";

@Component({
    selector: 'app-eblanko-concession-service-info-list',
    templateUrl: './eblanko-concession-service-info-list.component.html',
    styleUrls: ['./eblanko-concession-service-info-list.component.less']
})
export class EblankoConcessionServiceInfoListComponent {
    @Input() eblankoForm: FormGroup;
    @Input() title: string;
    @Input() readOnly: boolean = false;
    @Output() dataChange: EventEmitter<EblankoConcessionServiceInfo[]> = new EventEmitter();

    selectedData: EblankoConcessionServiceInfo;
    selectedDataIndex: number;
    isModalVisible: boolean = false;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.concessionServiceInfos;

    @ViewChild('importFileInput') importFileInput: ElementRef;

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
    }

    get concessionServiceInfoArray(): FormArray {
        return this.eblankoForm.get(this.formGroupName) as FormArray;
    }

    add(): void {
        this.selectedData = null;
        this.selectedDataIndex = -1;
        this.showModal();
    }

    editAt(index: number): void {
        this.selectedData = this.concessionServiceInfoArray.at(index).value;
        this.selectedDataIndex = index;
        this.showModal();
    }

    deleteAt(index: number): void {
        this.concessionServiceInfoArray.removeAt(index);
        this.emitDataChange();
    }

    onDataSave(data: EblankoConcessionServiceInfo): void {
        if (!data) {
            this.closeModal();
            return;
        }

        if (this.selectedDataIndex > -1) {
            this.concessionServiceInfoArray.at(this.selectedDataIndex).setValue(data);
        } else {
            this.concessionServiceInfoArray.push(this.formBuilder.group(data));
        }

        this.emitDataChange();
        this.closeModal();
    }

    private emitDataChange(): void {
        this.dataChange.emit(this.concessionServiceInfoArray.value);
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
        const berthingImport = new ConcessionServiceInfoImport(file);
        let results: EblankoConcessionServiceInfo[] = [];
        try {
            results = await berthingImport.import();
        } catch (e) {
            this.notification.error(null, e.message);
            return;
        }
        if (results.length > 0) {
            results.forEach((info) => {
                this.concessionServiceInfoArray.push(this.formBuilder.group(info));
            });
            this.generatePnbpFromServiceInfo(results);
            this.emitDataChange();
        }
    }

    downloadExcel() {

        let fileUrl = '4_Format Konsesi Pelayanan Jasa Konsesi.xlsx';

        const link = document.createElement('a');
        link.href = 'assets/excel/' + fileUrl;
        link.download = fileUrl;
        link.click();
    }

    private generatePnbpFromServiceInfo(serviceInfos: EblankoConcessionServiceInfo[]): any {
        const tariffCode = getTariffCodeByEblankoCategory(EblankoCategory.JasaKonsesi);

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

            const paymentDetails: PaymentDetail[] = [];

            serviceInfos.forEach((serviceInfo) => {
                const fee = serviceInfo.grossIncome;
                let total = calculateTotal(tariff, fee);
                paymentDetails.push({
                    id: 0,
                    volume: fee,
                    total: total,
                    exchangeRate: 1,
                    tariff: tariff,
                    fkTariffId: tariff.id,
                    unit: tariff.unit,
                    ...(!useNominal ? { basicRate: 1 } : {})
                });
            });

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
