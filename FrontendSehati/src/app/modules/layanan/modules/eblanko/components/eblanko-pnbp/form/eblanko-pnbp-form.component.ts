import { Component, EventEmitter, Input, Output, OnInit, OnDestroy } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { PaymentDetail } from "@app/core/models/gen/paymentDetail";
import { Tariff } from "@app/core/models/gen/tariff";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Subject } from "rxjs";

enum SEARCH_TYPE {
    SEARCH = 'search',
    BROWSE = 'browse'
}

enum CURRENCY_CODE {
    IDR = '1',
    USD = '2'
}

@Component({
    selector: 'app-eblanko-pnbp-form',
    templateUrl: './eblanko-pnbp-form.component.html',
    styleUrls: ['./eblanko-pnbp-form.component.less']
})
export class EblankoPnbpFormComponent implements OnInit, OnDestroy {
    destroyed$: Subject<void> = new Subject();

    @Input() paymentDetail: PaymentDetail;
    @Output() paymentDetailSave: EventEmitter<PaymentDetail> = new EventEmitter();

    paymentDetailForm: FormGroup;
    searchType: SEARCH_TYPE = SEARCH_TYPE.BROWSE;
    SEARCH_TYPE = SEARCH_TYPE;
    CURRENCY_CODE = CURRENCY_CODE;

    useNominal: boolean = true;

    constructor(
        private formBuilder: FormBuilder,
        private notification: NzNotificationService,
    ) { }

    ngOnInit(): void {
        this.paymentDetailForm = this.createPaymentDetailForm(this.formBuilder);

        if (this.paymentDetail) {
            this.paymentDetailForm.patchValue(this.paymentDetail);
            this.paymentDetailForm.get('total').patchValue(this.numberFormatter(this.paymentDetail.total));

            // setup tarif 
            this.paymentDetailForm.get('code').patchValue(this.paymentDetail.tariff.code);
            this.paymentDetailForm.get('nominal').patchValue(this.paymentDetail.tariff.nominal);
            this.paymentDetailForm.get('percentage').patchValue(this.paymentDetail.tariff.percentage);
            this.paymentDetailForm.get('fullDescription').patchValue(this.paymentDetail.tariff.fullDescription);

            this.setExchangeRateValidation(this.paymentDetail.tariff);
            this.determineNominalOrPercentage(this.paymentDetail.tariff);

        }
    }

    ngOnDestroy(): void {
        this.destroyed$.next();
        this.destroyed$.complete();
    }

    get f() {
        return this.paymentDetailForm.controls;
    }

    createPaymentDetailForm(formBuilder: FormBuilder): FormGroup {
        let form = formBuilder.group({
            id: [0, []],
            volume: [null, [Validators.required]],
            total: [null, [Validators.required]],
            fkTariffId: [null, [Validators.required]],
            tariff: [null, [Validators.required]],
            exchangeRate: [null, [Validators.required]],
            basicRate: [null, [Validators.required]],

            code: [null, [Validators.required]],
            unit: [null, [Validators.required]],
            nominal: [null, [Validators.required]],
            percentage: [null, [Validators.required]],
            fullDescription: [null, [Validators.required]],
        });

        // make nominal disabled
        form.get('code').disable();
        form.get('nominal').disable();
        form.get('percentage').disable();
        form.get('fullDescription').disable();

        return form;
    }

    onSave(): void {
        validateAllFormFields(this.paymentDetailForm);
        if (this.paymentDetailForm.invalid) {
            return;
        }

        // convert total to number
        this.f.total.patchValue(this.convertToNumber(this.f.total.value));

        this.paymentDetailSave.emit(this.paymentDetailForm.value);
    }

    onCancel(): void {
        this.paymentDetailSave.emit(null);
    }

    onTariffSelected(tariff: Tariff): void {
        this.f.fkTariffId.patchValue(tariff.id);
        this.f.tariff.patchValue(tariff);

        this.f.code.patchValue(tariff.code);
        this.f.unit.patchValue(tariff.unit);
        this.f.nominal.patchValue(tariff.nominal);
        this.f.percentage.patchValue(tariff.percentage);
        this.f.fullDescription.patchValue(tariff.fullDescription);

        this.calculateTotal();
        this.setExchangeRateValidation(tariff);
        this.determineNominalOrPercentage(tariff);
    }

    determineNominalOrPercentage(tariff: Tariff): void {
        if (!tariff) return;

        const useNominal = tariff.percentage === 0;

        this.useNominal = useNominal;

        this.setBasicRateValidation(useNominal);
    }

    calculateTotal(): void {
        let volume = this.f.volume.value;
        let nominal = this.f.nominal.value;
        let percentage = this.f.percentage.value;

        // check if has exchange rate
        let exchangeRate = this.f.exchangeRate.value ?? 1;

        // only appear if not using nominal(use percentage)
        let basicRate = this.f.basicRate.value ?? 1;

        let totalInNumber = 0;
        if (this.useNominal) {
            totalInNumber = volume * nominal * exchangeRate;
        } else {
            totalInNumber = volume * (percentage / 100) * exchangeRate * basicRate;
        }

        //round
        totalInNumber = Math.round(totalInNumber);

        this.f.total.patchValue(this.numberFormatter(totalInNumber));
    }

    toggleSearchType(): void {
        this.searchType = this.searchType === SEARCH_TYPE.SEARCH ? SEARCH_TYPE.BROWSE : SEARCH_TYPE.SEARCH;
    }

    setExchangeRateValidation(tariff: Tariff): void {
        const { currencyCode } = tariff;

        if (!currencyCode) return;

        if (currencyCode === CURRENCY_CODE.IDR) {
            this.f.exchangeRate.disable({ emitEvent: false });
            return;
        }

        this.f.exchangeRate.enable({ emitEvent: false });
    }

    setBasicRateValidation(useNominal: boolean): void {
        if (useNominal) {
            this.f.basicRate.disable({ emitEvent: false });
            return;
        }

        this.f.basicRate.enable({ emitEvent: false });
    }

    onTotalChange(event: any): void {
        const numberFormat = this.convertToNumber(event.target.value);
        this.f.total.patchValue(this.numberFormatter(numberFormat));
    }

    convertToNumber(stringNumber: string): number {
        const cleanedNumber = stringNumber.replace(/\./g, "").replace(",", ".");
        return parseFloat(cleanedNumber) || 0;
    }

    // transform number to thousand separator without decimal and currency code
    numberFormatter = (value: number) => {
        return value ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") : '';
    }
}