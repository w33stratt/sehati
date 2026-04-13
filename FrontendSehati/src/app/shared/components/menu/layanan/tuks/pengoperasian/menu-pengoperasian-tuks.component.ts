import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPengoperasianTuksTask } from '@app/core/models/gen/beritaAcaraPengoperasianTuksTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PengoperasianTuksTask } from '@app/core/models/gen/pengoperasianTuksTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-pengoperasian-tuks',
  templateUrl: './menu-pengoperasian-tuks.component.html',
  styleUrls: ['./menu-pengoperasian-tuks.component.less']
})
export class MenuPengoperasianTuksComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPengoperasianTuksTask = BeritaAcaraPengoperasianTuksTask;
  PengoperasianTuksTask = PengoperasianTuksTask;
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