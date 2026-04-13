import { Component, Input, Signal, OnInit } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganKerjaKerukReklamasiTask } from '@app/core/models/gen/perpanjanganKerjaKerukReklamasiTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-keruk-perpanjangan-keruk-dan-reklamasi',
  templateUrl: './perpanjangan-keruk-dan-reklamasi.component.html',
  styleUrls: ['./perpanjangan-keruk-dan-reklamasi.component.less']
})
export class MenuKerukPerpanjanganKerukDanReklamasiComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  PerpanjanganKerjaKerukReklamasiTask = PerpanjanganKerjaKerukReklamasiTask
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