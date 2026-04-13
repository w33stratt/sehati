import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { DjplSatuanKerja } from '@app/core/models/gen/djplSatuanKerja';
import { SatuanKerja } from '@app/core/models/gen/satuanKerja';

@Component({
  selector: 'app-port-upt-tab',
  templateUrl: './port-upt-tab.component.html',
  styleUrl: './port-upt-tab.component.less'
})
export class PortUptTabComponent implements OnInit, OnDestroy{
  @Input() satuanKerja: DjplSatuanKerja;

  constructor() {
  }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
  }

  listOfData = [
    {
      key: '1',
      name: 'John Brown',
      age: 32,
      address: 'New York No. 1 Lake Park'
    },
    {
      key: '2',
      name: 'Jim Green',
      age: 42,
      address: 'London No. 1 Lake Park'
    },
    {
      key: '3',
      name: 'Joe Black',
      age: 32,
      address: 'Sidney No. 1 Lake Park'
    }
  ];

}
