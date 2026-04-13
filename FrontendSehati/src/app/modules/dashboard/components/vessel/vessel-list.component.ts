import { Component } from '@angular/core';
import { NzTableFilterFn, NzTableFilterList, NzTableSortFn, NzTableSortOrder } from 'ng-zorro-antd/table';


interface DataItem {
  country: string;
  NameVessel: string;
  DeparturePort: string;
  DestinationPort: string;
  ReportedETA: string;
  CurrentPort: string;
  TimeofLatestPosition: number;
  Latitude: number;
  Longitude: number;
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
  selector: 'app-vessel-list',
  templateUrl: './vessel-list.component.html',
  styleUrl: './vessel-list.component.less'
})
export class VesselListComponent {

  listOfVessel: DataItem[] = [
    {
      country: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Flag_of_Indonesia.svg',
      NameVessel: 'Queen Mary',
      DeparturePort: 'Merak',
      DestinationPort: 'Tanjung Priok',
      ReportedETA: '2024-08-23,12:23 WIB',
      CurrentPort: 'Merak',
      TimeofLatestPosition: 101,
      Latitude: 43747392,
      Longitude: 637023,
    },
    {
      country: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Flag_of_Indonesia.svg',
      NameVessel: 'KM Kelud',
      DeparturePort: 'Tanjung Priok',
      DestinationPort: 'Belawan',
      ReportedETA: '2024-10-15, 14:30 WIB',
      CurrentPort: 'Tanjung Priok',
      TimeofLatestPosition: 1697023200, // Unix timestamp untuk representasi waktu
      Latitude: -5.1348,
      Longitude: 106.8821,
    },
    {
      country: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Flag_of_Japan.svg',
      NameVessel: 'MV Haruna',
      DeparturePort: 'Kobe',
      DestinationPort: 'Yokohama',
      ReportedETA: '2024-10-12, 18:00 JST',
      CurrentPort: 'Kobe',
      TimeofLatestPosition: 1696882800, // Unix timestamp
      Latitude: 34.6864,
      Longitude: 135.5200,
    },
    {
      country: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Flag_of_Singapore.svg',
      NameVessel: 'SS Singapore Pride',
      DeparturePort: 'Port of Singapore',
      DestinationPort: 'Port Klang',
      ReportedETA: '2024-10-11, 16:45 SGT',
      CurrentPort: 'Port of Singapore',
      TimeofLatestPosition: 1696839900, // Unix timestamp
      Latitude: 1.2644,
      Longitude: 103.8200,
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
      name: 'Nama Kapal',
      sortOrder: null,
      sortFn: (a: DataItem, b: DataItem) => a.NameVessel.localeCompare(b.NameVessel),
      sortDirections: ['ascend', 'descend', null],
      filterMultiple: true,
      listOfFilter: [
        { text: 'Queen Mary', value: 'Queen Mary' },
      ],
      filterFn: (list: string[], item: DataItem) => list.some(NameVessel => item.NameVessel.indexOf(NameVessel) !== -1)
    },

    {
      name: 'Pelabuhan Keberangkatan',
      sortOrder: null,
      sortFn: (a: DataItem, b: DataItem) => a.DeparturePort.localeCompare(b.DeparturePort),
      sortDirections: ['ascend', 'descend', null],
      filterMultiple: true,
      listOfFilter: [
        { text: 'Merak', value: 'Merak' },
      ],
      filterFn: (list: string[], item: DataItem) => list.some(DeparturePort => item.DeparturePort.indexOf(DeparturePort) !== -1)
    },

    {
      name: 'Pelabuhan Tujuan',
      sortOrder: null,
      sortFn: (a: DataItem, b: DataItem) => a.DestinationPort.localeCompare(b.DestinationPort),
      sortDirections: ['ascend', 'descend', null],
      filterMultiple: true,
      listOfFilter: [
        { text: 'Tanjung Priok', value: 'Tanjung Priok' },
      ],
      filterFn: (list: string[], item: DataItem) => list.some(DestinationPort => item.DestinationPort.indexOf(DestinationPort) !== -1)
    },

    {
      name: 'ETA',
      sortOrder: null,
      sortFn: (a: DataItem, b: DataItem) => a.ReportedETA.localeCompare(b.ReportedETA),
      sortDirections: ['ascend', 'descend', null],
      filterFn: (list: string[], item: DataItem) => list.some(ReportedETA => item.ReportedETA.indexOf(ReportedETA) !== -1)
    },

    {
      name: 'Pelabuhan Saat Ini',
      sortOrder: null,
      sortFn: (a: DataItem, b: DataItem) => a.CurrentPort.localeCompare(b.CurrentPort),
      sortDirections: ['ascend', 'descend', null],
      filterFn: (list: string[], item: DataItem) => list.some(CurrentPort => item.CurrentPort.indexOf(CurrentPort) !== -1)
    },

    {
      name: 'Posisi Terakhir',
      sortOrder: 'descend',
      sortFn: (a: DataItem, b: DataItem) => a.TimeofLatestPosition - b.TimeofLatestPosition,
      sortDirections: ['descend', null]
    },

    {
      name: 'Latitude',
      sortOrder: 'descend',
      sortFn: (a: DataItem, b: DataItem) => a.Latitude - b.Latitude,
      sortDirections: ['descend', null]
    },

    {
      name: 'Longitude',
      sortOrder: 'descend',
      sortFn: (a: DataItem, b: DataItem) => a.Longitude - b.Longitude,
      sortDirections: ['descend', null]
    },
  ];
  router: any;

  back(): void {
    this.router.navigate(['../map']);
  }
}
