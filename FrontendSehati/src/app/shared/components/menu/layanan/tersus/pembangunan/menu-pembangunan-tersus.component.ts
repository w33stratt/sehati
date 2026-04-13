import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPembangunanTersusTask } from '@app/core/models/gen/beritaAcaraPembangunanTersusTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembangunanTersusTask } from '@app/core/models/gen/pembangunanTersusTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-pembangunan-tersus',
  templateUrl: './menu-pembangunan-tersus.component.html',
  styleUrls: ['./menu-pembangunan-tersus.component.less']
})
export class MenuPembangunanTersusComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPembangunanTersusTask = BeritaAcaraPembangunanTersusTask;
  PembangunanTersusTask = PembangunanTersusTask;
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