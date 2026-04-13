import { Component } from '@angular/core';
import { NzTableFilterFn, NzTableFilterList, NzTableSortFn, NzTableSortOrder } from 'ng-zorro-antd/table';

interface DataItem {
  numberDSI: number;
  NameSbnp: string;
  category: string;
  type: string;
  owner: string;
  vessel: string;
  navigationDistrict: number;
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
  selector: 'app-sbnp-list',
  templateUrl: './sbnp-list.component.html',
  styleUrl: './sbnp-list.component.less'
})
export class SbnpListComponent {

}
