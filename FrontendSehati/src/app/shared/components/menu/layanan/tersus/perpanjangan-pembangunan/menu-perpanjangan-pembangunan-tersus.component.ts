import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPerpanjanganPembangunanTersusTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPembangunanTersusTask } from '@app/core/models/gen/perpanjanganPembangunanTersusTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-perpanjangan-pembangunan-tersus',
  templateUrl: './menu-perpanjangan-pembangunan-tersus.component.html',
  styleUrls: ['./menu-perpanjangan-pembangunan-tersus.component.less']
})
export class MenuPerpanjanganPembangunanTersusComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;

  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPerpanjanganPembangunanTersusTask = BeritaAcaraPerpanjanganPembangunanTersusTask;
  PerpanjanganPembangunanTersusTask = PerpanjanganPembangunanTersusTask;
  SehatiRole = SehatiRole;

  constructor(
    private sharedService: SharedService
  ) { }

  ngOnInit() {
    this.openMenu = this.sharedService.getOpenMenu();
  }

  onOpenChange(menu: string, isOpen: boolean) {
    if (isOpen)
      this.sharedService.updateOpenMenu(['layanan', menu])
    else
      this.sharedService.setOpenMenu({ ...this.openMenu, [menu]: isOpen });
  }
}