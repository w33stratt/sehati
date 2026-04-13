import { Component, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { SupersetDashboardComponent } from '@app/modules/admin/components/superset-dashboard/superset-dashboard.component';
import { NzIconService } from 'ng-zorro-antd/icon';
import { NzModalService } from 'ng-zorro-antd/modal';
import { Subject } from 'rxjs';
import { portIcon } from '../../configs/dashboard-icon.config';

@Component({
  selector: 'app-map-dashboard-menu',
  templateUrl: './map-dashboard-menu.component.html',
  styleUrls: ['./map-dashboard-menu.component.less']
})
export class MapDashboardMenuComponent implements OnInit, OnDestroy, OnChanges {
  destroyed$: Subject<void> = new Subject();
  isCollapsed = true;

  constructor(
    private modalService: NzModalService,
    private iconService: NzIconService,
  ) {
    this.iconService.addIconLiteral('ng-zorro:port', portIcon);
  }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  ngOnChanges(changes: SimpleChanges): void {
  }

  showDashboardModal(dashboardId: string, title: string): void {
    let modal = this.modalService.create<SupersetDashboardComponent>({
      nzTitle: 'Dashboard ' + title,
      nzContent: SupersetDashboardComponent,
      nzViewContainerRef: null,
      nzWidth: '90%',
      nzFooter: [
        {
          label: 'Kembali',
          onClick: () => modal.destroy(),
        },
      ],
    });

    let instance = modal.getContentComponent();
    instance.dashboardId = dashboardId;
  }
}
