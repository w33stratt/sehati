import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPerpanjanganPembangunanTuksTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPembangunanTuksTask } from '@app/core/models/gen/perpanjanganPembangunanTuksTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-perpanjangan-pembangunan-tuks',
  templateUrl: './menu-perpanjangan-pembangunan-tuks.component.html',
  styleUrls: ['./menu-perpanjangan-pembangunan-tuks.component.less']
})
export class MenuPerpanjanganPembangunanTuksComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;

  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPerpanjanganPembangunanTuksTask = BeritaAcaraPerpanjanganPembangunanTuksTask;
  PerpanjanganPembangunanTuksTask = PerpanjanganPembangunanTuksTask;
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