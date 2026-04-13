import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPembangunanTuksTask } from '@app/core/models/gen/beritaAcaraPembangunanTuksTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembangunanTuksTask } from '@app/core/models/gen/pembangunanTuksTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-pembangunan-tuks',
  templateUrl: './menu-pembangunan-tuks.component.html',
  styleUrls: ['./menu-pembangunan-tuks.component.less']
})
export class MenuPembangunanTuksComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPembangunanTuksTask = BeritaAcaraPembangunanTuksTask;
  PembangunanTuksTask = PembangunanTuksTask;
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