import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPerpanjanganPengoperasianTuksTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPengoperasianTuksTask } from '@app/core/models/gen/perpanjanganPengoperasianTuksTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-perpanjangan-pengoperasian-tuks',
  templateUrl: './menu-perpanjangan-pengoperasian-tuks.component.html',
  styleUrls: ['./menu-perpanjangan-pengoperasian-tuks.component.less']
})
export class MenuPerpanjanganPengoperasianTuksComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPerpanjanganPengoperasianTuksTask = BeritaAcaraPerpanjanganPengoperasianTuksTask;
  PerpanjanganPengoperasianTuksTask = PerpanjanganPengoperasianTuksTask;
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