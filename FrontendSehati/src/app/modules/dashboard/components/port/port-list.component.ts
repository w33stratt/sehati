import { Component } from '@angular/core';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTableFilterFn, NzTableFilterList, NzTableSortFn, NzTableSortOrder } from 'ng-zorro-antd/table';

interface DataItem {
  country: string;
  port: string;
  UNLOCODE: string;
  VesselInPort: number;
  Departures: number;
  Arrival: number;
  ExpectedArrivals: number;
  AreaGlobal: string;
  AreaLocal: string;
}

interface ColumnItem {
  name: string;
  sortOrder: NzTableSortOrder | null;
  sortFn: NzTableSortFn<DataItem> | null;
  listOfFilter?: NzTableFilterList;
  filterFn?: NzTableFilterFn<DataItem> | null;
  filterMultiple?: boolean;
  sortDirections: NzTableSortOrder[];
}

@Component({
  selector: 'app-port-list',
  templateUrl: './port-list.component.html',
  styleUrl: './port-list.component.less'
})
export class PortListComponent {

  listOfPort: DataItem[] = [
    {
      country: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Flag_of_Indonesia.svg',
      port: 'Tanjung Priok',
      UNLOCODE: 'IDJKT',
      VesselInPort: 221,
      Departures: 140,
      Arrival: 158,
      ExpectedArrivals: 101,
      AreaGlobal: 'Indonesia',
      AreaLocal: 'Laut Jawa',
    },
  ];

  listOfColumns: ColumnItem[] = [
    {
      name: 'Negara',
      sortOrder: null,
      sortFn: (a: DataItem, b: DataItem) => a.country.localeCompare(b.country),
      sortDirections: ['ascend', 'descend', null],
      listOfFilter: [],
      filterFn: (list: string[], item: DataItem) => list.some(country => item.country.indexOf(country) !== -1)
    },
    {
      name: 'Pelabuhan',
      sortOrder: null,
      sortFn: (a: DataItem, b: DataItem) => a.port.localeCompare(b.port),
      sortDirections: ['ascend', 'descend', null],
      filterMultiple: true,
      listOfFilter: [
        { text: 'Jakarta', value: 'Jakarta' },
      ],
      filterFn: (list: string[], item: DataItem) => list.some(port => item.port.indexOf(port) !== -1)
    },

    {
      name: 'UNLOCODE',
      sortOrder: null,
      sortFn: (a: DataItem, b: DataItem) => a.UNLOCODE.localeCompare(b.UNLOCODE),
      sortDirections: ['ascend', 'descend', null],
      filterMultiple: true,
      listOfFilter: [
        { text: 'IDJKT', value: 'IDJKT' },
      ],
      filterFn: (list: string[], item: DataItem) => list.some(UNCLOCODE => item.UNLOCODE.indexOf(UNCLOCODE) !== -1)
    },

    {
      name: 'Kapal dalam pelabuhan',
      sortOrder: 'descend',
      sortFn: (a: DataItem, b: DataItem) => a.VesselInPort - b.VesselInPort,
      sortDirections: ['descend', null]
    },

    {
      name: 'Keberangkatan',
      sortOrder: 'descend',
      sortFn: (a: DataItem, b: DataItem) => a.Departures - b.Departures,
      sortDirections: ['descend', null]
    },

    {
      name: 'Kedatangan',
      sortOrder: 'descend',
      sortFn: (a: DataItem, b: DataItem) => a.Arrival - b.Arrival,
      sortDirections: ['descend', null]
    },

    {
      name: 'Perkiraan Kedatangan',
      sortOrder: 'descend',
      sortFn: (a: DataItem, b: DataItem) => a.ExpectedArrivals - b.ExpectedArrivals,
      sortDirections: ['descend', null]
    },

    {
      name: 'Area Global',
      sortOrder: null,
      sortFn: (a: DataItem, b: DataItem) => a.AreaGlobal.localeCompare(b.AreaGlobal),
      sortDirections: ['ascend', 'descend', null],
      filterMultiple: true,
      listOfFilter: [
        { text: 'Indonesia', value: 'Indonesia' },
      ],
      filterFn: (list: string[], item: DataItem) => list.some(AreaGlobal => item.AreaGlobal.indexOf(AreaGlobal) !== -1)
    },

    {
      name: 'Area Local',
      sortOrder: null,
      sortFn: (a: DataItem, b: DataItem) => a.AreaLocal.localeCompare(b.AreaLocal),
      sortDirections: ['ascend', 'descend', null],
      filterMultiple: true,
      listOfFilter: [
        { text: 'Laut Jawa', value: 'Laut Jawa' },
      ],
      filterFn: (list: string[], item: DataItem) => list.some(AreaLocal => item.AreaLocal.indexOf(AreaLocal) !== -1)
    },
  ];

  router: any;

  back(): void {
    this.router.navigate(['../map']);
  }
}
