import { Component, Input, Signal, OnInit } from '@angular/core';
import { KerjaKerukTask } from '@app/core/models/gen/kerjaKerukTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembangunanTersusTask } from '@app/core/models/gen/pembangunanTersusTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-keruk-kerja-keruk',
  templateUrl: './kerja-keruk.component.html',
  styleUrls: ['./kerja-keruk.component.less']
})
export class MenuKerukKerjaKerukComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  KerjaKerukTask = KerjaKerukTask;
  PembangunanTersusTask = PembangunanTersusTask;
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