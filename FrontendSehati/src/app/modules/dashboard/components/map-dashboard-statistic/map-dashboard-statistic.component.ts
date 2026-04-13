import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-map-dashboard-statistic',
  templateUrl: './map-dashboard-statistic.component.html',
  styleUrl: './map-dashboard-statistic.component.less'
})
export class MapDashboardStatisticComponent {
  @Input() totalVesselAis: number = 0;
  @Input() totalPort: number = 0;
  @Input() totalTersus: number = 0;
  @Input() totalTuks: number = 0;
  @Input() totalSbnp: number = 0;
  @Input() totalUpt: number = 0;
  // @Input() totalTersus: number | null = 5;;
  // @Input() totalTuks: number | null = 5;;
  @Input() vesselColors: number[] = [];
}
