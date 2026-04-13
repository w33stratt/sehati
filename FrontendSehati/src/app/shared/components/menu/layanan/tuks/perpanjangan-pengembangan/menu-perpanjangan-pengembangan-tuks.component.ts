import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPerpanjanganPengembanganTuksTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuksTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPengembanganTuksTask } from '@app/core/models/gen/perpanjanganPengembanganTuksTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-perpanjangan-pengembangan-tuks',
  templateUrl: './menu-perpanjangan-pengembangan-tuks.component.html',
  styleUrls: ['./menu-perpanjangan-pengembangan-tuks.component.less']
})
export class MenuPerpanjanganPengembanganTuksComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;

  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPerpanjanganPengembanganTuksTask = BeritaAcaraPerpanjanganPengembanganTuksTask;
  PerpanjanganPengembanganTuksTask = PerpanjanganPengembanganTuksTask;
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