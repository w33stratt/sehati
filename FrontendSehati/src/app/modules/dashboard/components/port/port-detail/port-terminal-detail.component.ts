import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { DjplPortDock } from '@app/core/models/gen/djplPortDock';
import { DjplPortEquipment } from '@app/core/models/gen/djplPortEquipment';
import { DjplPortShed } from '@app/core/models/gen/djplPortShed';
import { DjplPortTerminal } from '@app/core/models/gen/djplPortTerminal';
import { DjplPortYard } from '@app/core/models/gen/djplPortYard';

@Component({
  selector: 'app-port-terminal-detail',
  templateUrl: './port-terminal-detail.component.html',
  styleUrls: ['./port-terminal-detail.component.less']
})
export class PortTerminalDetailComponent implements OnInit, OnChanges {
  @Input() terminal: DjplPortTerminal;
  @Input() docks: DjplPortDock[] = [];
  @Input() sheds: DjplPortShed[] = [];
  @Input() yards: DjplPortYard[] = [];
  @Input() equipments: DjplPortEquipment[] = [];

  filteredDocks: DjplPortDock[] = [];
  filteredSheds: DjplPortShed[] = [];
  filteredYards: DjplPortYard[] = [];
  filteredEquipments: DjplPortEquipment[] = [];

  totalTradeDockLength: number = 0;
  totalNonTradeDockLength: number = 0;
  totalYardArea: number = 0;
  totalShedArea: number = 0;

  kinerjaData = [
    { title: 'Trafik Kunjungan Kapal Domestik ', value: 'N/A' },
    { title: 'Trafik Kunjungan Kapal Internasional ', value: 'N/A' },
    { title: 'Trafik Petikemas Domestik', value: 'N/A' },
    { title: 'Trafik Petikemas Internasional', value: 'N/A' },
    { title: 'Trafik Non Petikemas Domestik', value: 'N/A' },
    { title: 'Trafik Non Petikemas Internasional ', value: 'N/A' },
    { title: 'Effective Time / Berthing Time', value: '' },
    { title: 'Box Crane Per Hour (BCH)', value: '' },
    { title: 'Box Ship Per Hour (BSH)', value: '' },
    { title: 'Berth Occupancy Ratio (BOR)', value: '' },
    { title: 'Shed Occupancy Ratio (SOR)', value: '' },
    { title: 'Yard Occupancy Ratio (YOR)', value: '' },
  ]

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.docks && changes.docks.currentValue) {
      let docks: DjplPortDock[] = changes.docks.currentValue;
      this.filteredDocks = docks.filter(dock => dock.terminalId === this.terminal.id);
      this.createDockStatistics(this.filteredDocks);
    }

    if (changes.yards && changes.yards.currentValue) {
      let yards: DjplPortYard[] = changes.yards.currentValue;
      this.filteredYards = yards.filter(yard => yard.terminalId === this.terminal.id);
      this.createYardStatistics(this.filteredYards);
    }

    if (changes.sheds && changes.sheds.currentValue) {
      let sheds: DjplPortShed[] = changes.sheds.currentValue;
      this.filteredSheds = sheds.filter(shed => shed.terminalId === this.terminal.id);
      this.createShedStatistics(this.filteredSheds);
    }

    if (changes.equipments && changes.equipments.currentValue) {
      let equipments: DjplPortEquipment[] = changes.equipments.currentValue;
      this.filteredEquipments = equipments.filter(equipment => equipment.terminalId === this.terminal.id);
    }
  }

  createDockStatistics(docks: DjplPortDock[]): void {
    this.totalTradeDockLength = docks.filter(dock => dock.isNiaga).reduce((acc, dock) => acc + dock.length, 0);
    this.totalNonTradeDockLength = docks.filter(dock => !dock.isNiaga).reduce((acc, dock) => acc + dock.length, 0);
  }

  createYardStatistics(yards: DjplPortYard[]): void {
    this.totalYardArea = yards.reduce((acc, yard) => acc + yard.area, 0);
  }

  createShedStatistics(sheds: DjplPortShed[]): void {
    this.totalShedArea = sheds.reduce((acc, shed) => acc + shed.area, 0);
  }
}