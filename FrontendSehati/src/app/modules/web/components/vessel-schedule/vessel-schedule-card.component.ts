import { Location } from "@angular/common";
import { Component, Input, OnInit } from '@angular/core';
import { PassengerVesselVoyage } from '@app/core/models/gen/passengerVesselVoyage';

@Component({
  selector: 'app-vessel-schedule-card',
  templateUrl: './vessel-schedule-card.component.html',
  styleUrl: './vessel-schedule-card.component.less'
})
export class VesselScheduleCardComponent implements OnInit {

  @Input() voyage: PassengerVesselVoyage;
  @Input() templateType: 'dynamicCard' | 'staticCard';

  skeletonArray = Array(8).fill(0);
  isDetailsVisible = false;

  constructor(
    private location: Location,
  ) {
  }

  ngOnInit(): void {
  }  

  calculateDurationDetailed(departureDate?: Date, arrivalDate?: Date): { days: number; hours: number; minutes: number } | null {
    if (!departureDate || !arrivalDate) {
      return null;
    }

    const departure = new Date(departureDate).getTime();
    const arrival = new Date(arrivalDate).getTime();

    const durationInMilliseconds = arrival - departure;

    if (durationInMilliseconds < 0) {
      return null;
    }

    const totalMinutes = Math.floor(durationInMilliseconds / (1000 * 60));
    const days = Math.floor(totalMinutes / (24 * 60));
    const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
    const minutes = totalMinutes % 60;

    return { days, hours, minutes };
  }

  back(): void {
    this.location.back();
  }

  toggleDetails(): void {
    this.isDetailsVisible = !this.isDetailsVisible;
  }
}

