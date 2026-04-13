import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalService } from 'ng-zorro-antd/modal';
import { PassengerVesselVoyageService } from '@app/core/services/sehati/passengerVesselVoyage.service';
import { PassengerVesselVoyage } from '@app/core/models/gen/passengerVesselVoyage';

@Component({
  selector: 'app-passenger-vessel-voyage-view',
  templateUrl: './passenger-vessel-voyage-view.component.html',
  styleUrls: ['./passenger-vessel-voyage-view.component.less'],
})
export class PassengerVesselVoyageViewComponent implements OnInit {
  @Input() permitId: number;

  isLoading: boolean = false;
  permit: PassengerVesselVoyage;

  constructor(
    private notification: NzNotificationService,
    private passengerVesselVoyageService: PassengerVesselVoyageService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
  ) {}

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.passengerVesselVoyageService.getAsync(id, {
      queryType: 'view',
    });

    this.isLoading = true;
    fetchEntity$.subscribe({
      next: (entity) => {
        this.isLoading = false;
        this.permit = entity;
      },
      error: (error) => {
        this.isLoading = false;
        this.notification.error(null, error.error?.detail || 'Gagal mengambil data.');
      },
    });
  }

  getTotalOrder(): number {
    return this.permit?.transits?.reduce((sum, transit) => sum + (transit?.order || 0), 0) || 0;
  }
}
