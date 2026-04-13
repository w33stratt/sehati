import { Component, EventEmitter, Input, Output } from "@angular/core";
import { PassengerVesselVoyageTransit } from "@app/core/models/gen/passengerVesselVoyageTransit";
import { PaymentDetail } from "@app/core/models/gen/paymentDetail";

@Component({
  selector: 'app-passenger-vessel-voyage-transit-list',
  templateUrl: './passenger-vessel-voyage-transit-list.component.html',
  styleUrls: ['./passenger-vessel-voyage-transit-list.component.less']
})
export class PassengerVesselVoyageTransitListComponent {
  @Input() passengerVesselVoyageTransits: PassengerVesselVoyageTransit[];
  @Input() readOnly: boolean = false;
  @Output() transitsChange: EventEmitter<PassengerVesselVoyageTransit[]> = new EventEmitter();

  selectedTransit: PaymentDetail;
  selectedTransitIndex: number;
  isModalVisible: boolean = false;

  constructor(
  ) { }

  add(): void {
    this.selectedTransit = null;
    this.selectedTransitIndex = -1;
    this.showModal();
  }

  editAt(index: number): void {
    this.selectedTransit = this.passengerVesselVoyageTransits[index];
    this.selectedTransitIndex = index;
    this.showModal();
  }

  deleteAt(index: number): void {
    this.passengerVesselVoyageTransits.splice(index, 1);
    this.transitsChange.emit([...this.passengerVesselVoyageTransits]);
  }

  onTransitSave(passengerVesselVoyageTransit: PassengerVesselVoyageTransit): void {
    if (!passengerVesselVoyageTransit) {
      this.closeModal();
      return;
    }

    passengerVesselVoyageTransit.order = this.generateTransitOrder();

    if (this.selectedTransitIndex > -1) {
      this.passengerVesselVoyageTransits[this.selectedTransitIndex] = passengerVesselVoyageTransit;
    } else {
      this.passengerVesselVoyageTransits.push(passengerVesselVoyageTransit);
    }

    this.transitsChange.emit([...this.passengerVesselVoyageTransits]);
    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }

  generateTransitOrder(): number {
    return this.passengerVesselVoyageTransits.length + 1;
  }

  moveUp(index: number): void {
    if (index === 0) {
      return;
    }

    const temp = this.passengerVesselVoyageTransits[index];
    this.passengerVesselVoyageTransits[index] = this.passengerVesselVoyageTransits[index - 1];
    this.passengerVesselVoyageTransits[index - 1] = temp;

    this.reorderTransits();
  }

  moveDown(index: number): void {
    if (index === this.passengerVesselVoyageTransits.length - 1) {
      return;
    }

    const temp = this.passengerVesselVoyageTransits[index];
    this.passengerVesselVoyageTransits[index] = this.passengerVesselVoyageTransits[index + 1];
    this.passengerVesselVoyageTransits[index + 1] = temp;

    this.reorderTransits();
  }

  reorderTransits(): void {
    this.passengerVesselVoyageTransits.forEach((transit, index) => {
      transit.order = index + 1;
    });
  }
}