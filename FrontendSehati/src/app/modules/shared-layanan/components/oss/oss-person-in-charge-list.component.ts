import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { OssPersonInChargeDto } from '@app/core/models/gen/ossPersonInChargeDto';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-oss-person-in-charge-list',
  templateUrl: './oss-person-in-charge-list.component.html',
  styleUrls: ['./oss-person-in-charge-list.component.less']
})
export class OssPersonInChargeListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() personsInCharge: OssPersonInChargeDto[] = [];

  constructor() { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}