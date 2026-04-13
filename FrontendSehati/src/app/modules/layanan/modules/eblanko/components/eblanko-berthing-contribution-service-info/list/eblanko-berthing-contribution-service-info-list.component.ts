import { Component, ElementRef, EventEmitter, Input, Output, ViewChild, OnInit, OnChanges, SimpleChanges } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { EblankoBerthingContributionServiceInfo } from "@app/core/models/gen/eblankoBerthingContributionServiceInfo";
import { EBLANKO_FORM_ATTRIBUTES } from "../../../eblanko-form";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { EblankoBerthingContributionDestinationType } from "@app/core/models/gen/eblankoBerthingContributionDestinationType";
import { BerthingImport } from "../../../helpers/berthing-import";
import { EblankoBerthingSubCategory } from "@app/core/models/gen/eblankoBerthingSubCategory";
import { TariffService } from "@app/core/services/sehati/tariff.service";
import { generatePaymentFromPaymentDetails, getTariffCodeByEblankoCategory } from "../../../helpers/pnbp-tariff";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";
import { PaymentDetail } from "@app/core/models/gen/paymentDetail";
import { Tariff } from "@app/core/models/gen/tariff";
import { Payment } from "@app/core/models/gen/payment";

@Component({
    selector: 'app-eblanko-berthing-contribution-service-info-list',
    templateUrl: './eblanko-berthing-contribution-service-info-list.component.html',
    styleUrls: ['./eblanko-berthing-contribution-service-info-list.component.less']
})
export class EblankoBerthingContributionServiceInfoListComponent implements OnInit {
    @Input() eblankoForm: FormGroup;
    @Input() title: string;
    @Input() readOnly: boolean = false;
    @Output() dataChange: EventEmitter<EblankoBerthingContributionServiceInfo[]> = new EventEmitter();

    selectedData: EblankoBerthingContributionServiceInfo;
    selectedDataIndex: number;
    isModalVisible: boolean = false;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.berthingContributionServiceInfos;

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

    get berthingContributionServiceInfoArray(): FormArray {
        return this.eblankoForm.get(this.formGroupName) as FormArray;
    }

    add(): void {
        if (!this.eblankoForm.controls.berthingContributionService.valid) {
            this.notification.error(null, 'Tolong pilih Sub Kategori terlebih dahulu');
            return;
        }

        this.selectedData = null;
        this.selectedDataIndex = -1;
        this.showModal();
    }

    editAt(index: number): void {
        this.selectedData = this.berthingContributionServiceInfoArray.at(index).value;
        this.selectedDataIndex = index;
        this.showModal();
    }

    deleteAt(index: number): void {
        this.berthingContributionServiceInfoArray.removeAt(index);
        this.emitDataChange();
    }

    onDataSave(data: EblankoBerthingContributionServiceInfo): void {
        if (!data) {
            this.closeModal();
            return;
        }

        if (this.selectedDataIndex > -1) {
            this.berthingContributionServiceInfoArray.at(this.selectedDataIndex).setValue(data);
        } else {
            this.berthingContributionServiceInfoArray.push(this.formBuilder.group(data));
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
        if (!this.eblankoForm.controls.berthingContributionService.valid) {
            this.notification.error(null, 'Tolong pilih Sub Kategori terlebih dahulu');
            return;
        }

        this.importFileInput.nativeElement.click();
    }

    async onImportFileSelected(event: any) {
        let file: File = event.target.files[0];
        const berthingImport = new BerthingImport(this.eblankoForm.controls.berthingContributionService.value.subCategory, file);
        let results: EblankoBerthingContributionServiceInfo[] = [];
        try {
            results = await berthingImport.import();
        } catch (e) {
            this.notification.error(null, e.message);
            return;
        }
        if (results.length > 0) {
            results.forEach((info) => {
                this.berthingContributionServiceInfoArray.push(this.formBuilder.group(info));
            });

            this.generatePnbpFromServiceInfo(results);

            this.emitDataChange();
        }
    }

    validateServiceInfo(serviceInfo: EblankoBerthingContributionServiceInfo): boolean {
        if (!serviceInfo.vesselName) {
            return false;
        }

        if (serviceInfo.destinationType != EblankoBerthingContributionDestinationType.Domestic && serviceInfo.destinationType != EblankoBerthingContributionDestinationType.Export) {
            return false;
        }

        return true;
    }


    downloadExcel() {

        const subCategoryControl = this.eblankoForm.get('berthingContributionService.subCategory');

        if (!subCategoryControl.valid) {
            this.notification.error(null, 'Tolong pilih Sub Kategori terlebih dahulu');
            return;
        }

        let fileUrl = '';

        if (subCategoryControl.value == EblankoBerthingSubCategory.Tunda) {
            fileUrl = '1_Format Kontribusi Pelayanan Jasa Kapal Tunda.xlsx';

        } else {
            fileUrl = '2_Format Kontribusi Pelayanan Jasa Kapal Pandu.xlsx';
        }

        const link = document.createElement('a');
        link.href = 'assets/excel/' + fileUrl;
        link.download = fileUrl;
        link.click();
    }

    private emitDataChange(): void {
        this.dataChange.emit(this.berthingContributionServiceInfoArray.value);
    }

    private calculateTotalFee(): void {
        if (!this.berthingContributionServiceInfoArray.value) return;

        this.totalFee = this.berthingContributionServiceInfoArray.value.reduce((acc, val) => acc + Number(val.fee), 0);
        this.totalFivePercentFee = this.berthingContributionServiceInfoArray.value.reduce((acc, val) => acc + Number(val.fivePercentFee), 0);
    }

    private generatePnbpFromServiceInfo(serviceInfos: EblankoBerthingContributionServiceInfo[]): any {
        const tariffCode = getTariffCodeByEblankoCategory(EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal);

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
                
                totalVolume += serviceInfo.fee;
                total += calculateTotal(tariff, serviceInfo.fee);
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
