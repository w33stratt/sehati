import { Component, Input, Signal, OnInit } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembangunanTersusTask } from '@app/core/models/gen/pembangunanTersusTask';
import { PerpanjanganKerjaKerukTask } from '@app/core/models/gen/perpanjanganKerjaKerukTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-keruk-perpanjangan-kerja-keruk',
  templateUrl: './perpanjangan-kerja-keruk.component.html',
  styleUrls: ['./perpanjangan-kerja-keruk.component.less']
})
export class MenuPerpanjanganKerukKerjaKerukComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  PerpanjanganKerjaKerukTask = PerpanjanganKerjaKerukTask;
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