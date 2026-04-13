import { Component, EventEmitter, Input, Output, OnInit, OnChanges, SimpleChanges } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";
import { PaymentDetail } from "@app/core/models/gen/paymentDetail";
import { generatePaymentFromPaymentDetails, getTariffCodeByEblankoCategory } from "../../../helpers/pnbp-tariff";
import { TariffService } from "@app/core/services/sehati/tariff.service";
import { Tariff } from "@app/core/models/gen/tariff";
import { EblankoBerthingContributionServiceInfo } from "@app/core/models/gen/eblankoBerthingContributionServiceInfo";
import { Payment } from "@app/core/models/gen/payment";
import { EBLANKO_FORM_ATTRIBUTES } from "../../../eblanko-form";
import { EblankoGlobalServiceInfo } from "@app/core/models/gen/eblankoGlobalServiceInfo";
import { EblankoConcessionServiceInfo } from "@app/core/models/gen/eblankoConcessionServiceInfo";

@Component({
  selector: 'app-eblanko-pnbp-list',
  templateUrl: './eblanko-pnbp-list.component.html',
  styleUrls: ['./eblanko-pnbp-list.component.less']
})
export class EblankoPnbpListComponent implements OnInit, OnChanges {
  @Input() eblankoForm: FormGroup;
  @Input() paymentDetails: PaymentDetail[];
  @Input() readOnly: boolean = false;
  @Output() paymentDetailsChange: EventEmitter<PaymentDetail[]> = new EventEmitter();

  selectedPaymentDetail: PaymentDetail;
  selectedPaymentDetailIndex: number;
  isModalVisible: boolean = false;

  totalBilling: number = 0;
  showGenerateButton: boolean = false;

  constructor(
    private tariffService: TariffService,
  ) { }


  get f() {
    return this.eblankoForm.controls;
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.calculateTotalBilling();
  }

  ngOnInit(): void {
    this.calculateTotalBilling();

    this.f.category.valueChanges.subscribe((category: EblankoCategory) => {
      if (
        category & EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal ||
        category & EblankoCategory.Global ||
        category & EblankoCategory.JasaKonsesi
      ) {
        this.showGenerateButton = true;
      } else {
        this.showGenerateButton = false;
      }
    });
  }

  add(): void {
    this.selectedPaymentDetail = null;
    this.selectedPaymentDetailIndex = -1;
    this.showModal();
  }

  editAt(index: number): void {
    this.selectedPaymentDetail = this.paymentDetails[index];
    this.selectedPaymentDetailIndex = index;
    this.showModal();
  }

  deleteAt(index: number): void {
    this.paymentDetails.splice(index, 1);
    this.paymentDetailsChange.emit([...this.paymentDetails]);
  }

  onPaymentDetailSave(paymentDetail: PaymentDetail): void {
    if (!paymentDetail) {
      this.closeModal();
      return;
    }

    if (this.selectedPaymentDetailIndex > -1) {
      this.paymentDetails[this.selectedPaymentDetailIndex] = paymentDetail;
    } else {
      this.paymentDetails.push(paymentDetail);
    }

    this.calculateTotalBilling();
    this.paymentDetailsChange.emit([...this.paymentDetails]);
    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }

  calculateTotalBilling(): void {
    if (!this.paymentDetails) return;

    this.totalBilling = this.paymentDetails.reduce((acc, curr) => acc + curr.total, 0);
  }

  generate(): void {
    // get current category
    const category = this.f.category.value;

    if (!category) return;

    if (category & EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal) {
      this.addPaymentDetails(EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal, this.eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.berthingContributionServiceInfos).value);
    }

    if (category & EblankoCategory.Global) {
      this.addPaymentDetails(EblankoCategory.Global, this.eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.berthingContributionServiceInfos).value);
    }

    if (category & EblankoCategory.JasaKonsesi) {
      this.addPaymentDetails(EblankoCategory.JasaKonsesi, this.eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.concessionServiceInfos).value);
    }
  }

  getFee(serviceInfo: EblankoBerthingContributionServiceInfo | EblankoGlobalServiceInfo | EblankoConcessionServiceInfo): number {
    if ('fee' in serviceInfo) {
      return serviceInfo.fee;
    }

    if ('parkingFee' in serviceInfo) {
      return serviceInfo.parkingFee;
    }

    if ('grossIncome' in serviceInfo) {
      return serviceInfo.grossIncome;
    }

    return 0;
  }

  addPaymentDetails(category: EblankoCategory, serviceInfos: EblankoBerthingContributionServiceInfo[] | EblankoGlobalServiceInfo[] | EblankoConcessionServiceInfo[]): void {
    if (!serviceInfos || serviceInfos.length == 0) return;

    const tariffCode = getTariffCodeByEblankoCategory(category);

    let isSum = false;
    if (category == EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal
      || category == EblankoCategory.Global) {
      isSum = true;
    }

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

      let newPaymentDetails: PaymentDetail[] = [];

      if (isSum) {
        let totalVolume = 0;
        let total = 0;
        serviceInfos.forEach((serviceInfo) => {
          const fee = this.getFee(serviceInfo);

          totalVolume += fee;
          total += calculateTotal(tariff, fee);
        });

        newPaymentDetails = [{
          id: 0,
          volume: totalVolume,
          total: total,
          exchangeRate: 1,
          tariff: tariff,
          fkTariffId: tariff.id,
          unit: tariff.unit,
          ...(!useNominal ? { basicRate: 1 } : {})
        }];
      } else {
        serviceInfos.forEach((serviceInfo) => {
          const fee = this.getFee(serviceInfo);
          let total = calculateTotal(tariff, fee);
          newPaymentDetails.push({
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
      }

      const existingPaymentDetails = this.paymentDetails;

      if (existingPaymentDetails.length > 0) {
        newPaymentDetails.push(...existingPaymentDetails);
      }

      const payment: Payment = generatePaymentFromPaymentDetails(newPaymentDetails);
      this.eblankoForm.get('payment').patchValue(payment);
      this.eblankoForm.get('paymentDetails').patchValue(newPaymentDetails);
    });
  }
}