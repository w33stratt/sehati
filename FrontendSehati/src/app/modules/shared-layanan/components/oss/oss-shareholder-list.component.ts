import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { OssShareholderDto } from '@app/core/models/gen/ossShareholderDto';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-oss-shareholder-list',
  templateUrl: './oss-shareholder-list.component.html',
  styleUrls: ['./oss-shareholder-list.component.less']
})
export class OssShareholderListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() shareholders: OssShareholderDto[] = [];

  constructor() { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}