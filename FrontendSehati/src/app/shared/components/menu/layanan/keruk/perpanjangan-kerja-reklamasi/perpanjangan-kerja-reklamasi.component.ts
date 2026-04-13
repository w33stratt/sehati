import { Component, Input, Signal, OnInit } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganKerjaReklamasiTask } from '@app/core/models/gen/perpanjanganKerjaReklamasiTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-keruk-perpanjangan-kerja-reklamasi',
  templateUrl: './perpanjangan-kerja-reklamasi.component.html',
  styleUrls: ['./perpanjangan-kerja-reklamasi.component.less']
})
export class MenuKerukPerpanjanganKerjaReklamasiComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  PerpanjanganKerjaReklamasiTask = PerpanjanganKerjaReklamasiTask;
  SehatiRole = SehatiRole;

  constructor(
    private sharedService: SharedService
  ) { }

  ngOnInit() {
    this.openMenu = this.sharedService.getOpenMenu();
  }

  onOpenChange(menu: string, isOpen: boolean) {
    this.sharedService.setOpenMenu({ ...this.openMenu, [menu]: isOpen });
  }
}