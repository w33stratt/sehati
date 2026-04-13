import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPengembanganTersusTask } from '@app/core/models/gen/beritaAcaraPengembanganTersusTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PengembanganTersusTask } from '@app/core/models/gen/pengembanganTersusTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-pengembangan-tersus',
  templateUrl: './menu-pengembangan-tersus.component.html',
  styleUrls: ['./menu-pengembangan-tersus.component.less']
})
export class MenuPengembanganTersusComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPengembanganTersusTask = BeritaAcaraPengembanganTersusTask;
  PengembanganTersusTask = PengembanganTersusTask;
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