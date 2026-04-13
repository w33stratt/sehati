import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { DjplSatuanKerja } from '@app/core/models/gen/djplSatuanKerja';
import { SatuanKerja } from '@app/core/models/gen/satuanKerja';

@Component({
  selector: 'app-port-monitor-tab',
  templateUrl: './port-monitor-tab.component.html',
  styleUrl: './port-monitor-tab.component.less'
})
export class PortMonitorTabComponent implements OnInit, OnDestroy{
  @Input() satuanKerja: DjplSatuanKerja;

  constructor() {
  }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
  }

}
