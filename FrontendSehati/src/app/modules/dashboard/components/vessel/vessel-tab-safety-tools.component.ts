import { Component, Input, OnInit } from '@angular/core';
import { DjplVesselAnnualInspectionItem } from '@app/core/models/gen/djplVesselAnnualInspectionItem';
import { Vessel } from '@app/core/models/gen/vessel';

@Component({
  selector: 'app-vessel-tab-safety-tools',
  templateUrl: './vessel-tab-safety-tools.component.html',
  styleUrls: ['./vessel-tab-safety-tools.component.less'],
})
export default class VesselTabSafetyToolsComponent implements OnInit {

  @Input() vessel: Vessel;
  @Input() vesselSafetyTools: DjplVesselAnnualInspectionItem[] = [];

  constructor(
  ) {}

  ngOnInit(): void {
  }
}
