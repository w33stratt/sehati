import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPengoperasianTersusTask } from '@app/core/models/gen/beritaAcaraPengoperasianTersusTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PengoperasianTersusTask } from '@app/core/models/gen/pengoperasianTersusTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-pengoperasian-tersus',
  templateUrl: './menu-pengoperasian-tersus.component.html',
  styleUrls: ['./menu-pengoperasian-tersus.component.less']
})
export class MenuPengoperasianTersusComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPengoperasianTersusTask = BeritaAcaraPengoperasianTersusTask;
  PengoperasianTersusTask = PengoperasianTersusTask;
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