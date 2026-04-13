import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DjplPortAnchorage } from '@app/core/models/gen/djplPortAnchorage';
import { DjplPortAnchorageCoordinate } from '@app/core/models/gen/djplPortAnchorageCoordinate';
import { DjplPortBreakwater } from '@app/core/models/gen/djplPortBreakwater';
import { DjplPortBreakwaterCoordinate } from '@app/core/models/gen/djplPortBreakwaterCoordinate';
import { DjplPortChannel } from '@app/core/models/gen/djplPortChannel';
import { DjplPortDock } from '@app/core/models/gen/djplPortDock';
import { DjplPortEquipment } from '@app/core/models/gen/djplPortEquipment';
import { DjplPortShed } from '@app/core/models/gen/djplPortShed';
import { DjplPortTerminal } from '@app/core/models/gen/djplPortTerminal';
import { DjplPortYard } from '@app/core/models/gen/djplPortYard';
import { NzTabChangeEvent } from 'ng-zorro-antd/tabs';
import { Subject, takeUntil } from 'rxjs';
import { Query } from '@app/core/models/query';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { getNzSortString } from '@app/core/helpers/sort';

@Component({
  selector: 'app-port-facility-tab',
  templateUrl: './port-facility-tab.component.html',
  styleUrl: './port-facility-tab.component.less'
})
export class PortFacilityTabComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() terminals: DjplPortTerminal[] = [];
  @Input() terminalsCount: number = 0;
  @Input() query: Query;
  @Output() queryParamsChange: EventEmitter<any> = new EventEmitter();
  @Input() docks: DjplPortDock[] = [];
  @Input() sheds: DjplPortShed[] = [];
  @Input() yards: DjplPortYard[] = [];
  @Input() equipments: DjplPortEquipment[] = [];
  @Input() channels: DjplPortChannel[] = [];
  @Input() channelsCount: number = 0;
  @Input() breakwaters: DjplPortBreakwater[] = [];
  @Input() breakwatersCount: number = 0;
  @Input() breakwaterCoordinates: DjplPortBreakwaterCoordinate[] = [];
  @Input() anchorages: DjplPortAnchorage[] = [];
  @Input() anchoragesCount: number = 0;
  @Input() anchorageCoordinates: DjplPortAnchorageCoordinate[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
  }

  onTableChange(params: NzTableQueryParams): void {
    const newQuery = {
      ...this.query,
      page: params.pageIndex,
      perPage: params.pageSize,
      sort: getNzSortString(params)
    };
    console.log('Updated query:', newQuery);

    this.queryParamsChange.emit(newQuery);

    this.router.navigate([], {
      queryParams: newQuery,
      queryParamsHandling: 'merge',
    });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}
