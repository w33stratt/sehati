import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { DjplPort } from '@app/core/models/gen/djplPort';
import { DjplPortBreakwater } from '@app/core/models/gen/djplPortBreakwater';
import { DjplPortDock } from '@app/core/models/gen/djplPortDock';
import { DjplPortEquipment } from '@app/core/models/gen/djplPortEquipment';
import { DjplPortShed } from '@app/core/models/gen/djplPortShed';
import { DjplPortTerminal } from '@app/core/models/gen/djplPortTerminal';
import { DjplPortYard } from '@app/core/models/gen/djplPortYard';
import { SatuanKerja } from '@app/core/models/gen/satuanKerja';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-port-data-tab',
  templateUrl: './port-data-tab.component.html',
  styleUrl: './port-data-tab.component.less'
})
export class PortDataTabComponent implements OnInit, OnDestroy, OnChanges {
  destroyed$: Subject<void> = new Subject();

  @Input() port: DjplPort;
  @Input() docks: DjplPortDock[] = [];
  @Input() yards: DjplPortYard[] = [];
  @Input() sheds: DjplPortShed[] = [];
  @Input() breakwaters: DjplPortBreakwater[] = [];
  @Input() satuanKerja: SatuanKerja;
  @Input() terminals: DjplPortTerminal[] = [];
  @Input() equipments: DjplPortEquipment[] = [];

  portStatistics = {
    'totalTradeDockLength': { title: "Total Panjang Dermaga Niaga", value: 0, unit: 'm' }, // port dock length is niaga
    'totalNonTradeDockLength': { title: "Total Panjang Dermaga Non Niaga", value: 0, unit: 'm' }, // port dock length is not niaga
    'maxVesselDwt': { title: "Maksimum Ukuran Kapal", value: 0, unit: 'ton' }, // maximum vessel dwt
    'totalShedArea': { title: "Total Luas Gudang", value: 0, unit: 'm' }, // port shed area
    'totalYardArea': { title: "Total Lapangan Penumpukan", value: 0, unit: 'm2' }, // port yard
    'totalBreakwaterLength': { title: "Total Panjang Breakwater", value: 0, unit: 'm' }, // port breakwater length    
  }

  constructor() { }

  ngOnInit(): void {    
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.docks && changes.docks.currentValue) {
      this.createDockStatistics(changes.docks.currentValue);
    }

    if (changes.yards && changes.yards.currentValue) {
      this.createYardStatistics(changes.yards.currentValue);
    }

    if (changes.sheds && changes.sheds.currentValue) {
      this.createShedStatistics(changes.sheds.currentValue);
    }

    if (changes.breakwaters && changes.breakwaters.currentValue) {
      this.createBreakwaterStatistics(changes.breakwaters.currentValue);
    }
  }

  createDockStatistics(docks: DjplPortDock[]): void {
    let totalTradeDockLength = docks.filter(d => d.isNiaga).reduce((acc, dock) => acc + dock.length, 0);
    let totalNonTradeDockLength = docks.filter(d => !d.isNiaga).reduce((acc, dock) => acc + dock.length, 0);
    let maxVesselDwt = docks.reduce((acc, dock) => Math.max(acc, dock.maximumVesselDwt), 0);

    this.portStatistics['totalTradeDockLength'] = { title: "Total Panjang Dermaga Niaga", value: totalTradeDockLength, unit: 'm' };
    this.portStatistics['totalNonTradeDockLength'] = { title: "Total Panjang Dermaga Non Niaga", value: totalNonTradeDockLength, unit: 'm' };
    this.portStatistics['maxVesselDwt'] = { title: "DWT Kapal Maksimum", value: maxVesselDwt, unit: 'ton' };
  }

  createShedStatistics(sheds: DjplPortShed[]): void {
    let totalShedArea = sheds.reduce((acc, shed) => acc + shed.area, 0);
    this.portStatistics['totalShedArea'] = { title: "Total Luas Gudang", value: totalShedArea, unit: 'm' };
  }

  createYardStatistics(yards: DjplPortYard[]): void {
    let totalYardArea = yards.reduce((acc, yard) => acc + yard.area, 0);
    this.portStatistics['totalYardArea'] = { title: "Total Lapangan Penumpukan", value: totalYardArea, unit: 'm2' };
  }

  createBreakwaterStatistics(breakwaters: DjplPortBreakwater[]): void {
    let totalBreakwaterLength = breakwaters.reduce((acc, breakwater) => acc + breakwater.length, 0);
    this.portStatistics['totalBreakwaterLength'] = { title: "Total Panjang Breakwater", value: totalBreakwaterLength, unit: 'm' };
  }  
}
