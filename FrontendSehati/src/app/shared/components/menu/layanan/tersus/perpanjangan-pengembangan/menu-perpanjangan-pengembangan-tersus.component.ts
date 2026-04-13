import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPerpanjanganPengembanganTersusTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPengembanganTersusTask } from '@app/core/models/gen/perpanjanganPengembanganTersusTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-perpanjangan-pengembangan-tersus',
  templateUrl: './menu-perpanjangan-pengembangan-tersus.component.html',
  styleUrls: ['./menu-perpanjangan-pengembangan-tersus.component.less']
})
export class MenuPerpanjanganPengembanganTersusComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;

  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPerpanjanganPengembanganTersusTask = BeritaAcaraPerpanjanganPengembanganTersusTask;
  PerpanjanganPengembanganTersusTask = PerpanjanganPengembanganTersusTask;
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