import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPerpanjanganPengoperasianTersusTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersusTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPengoperasianTersusTask } from '@app/core/models/gen/perpanjanganPengoperasianTersusTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-perpanjangan-pengoperasian-tersus',
  templateUrl: './menu-perpanjangan-pengoperasian-tersus.component.html',
  styleUrls: ['./menu-perpanjangan-pengoperasian-tersus.component.less']
})
export class MenuPerpanjanganPengoperasianTersusComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPerpanjanganPengoperasianTersusTask = BeritaAcaraPerpanjanganPengoperasianTersusTask;
  PerpanjanganPengoperasianTersusTask = PerpanjanganPengoperasianTersusTask;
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