import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPengembanganTuksTask } from '@app/core/models/gen/beritaAcaraPengembanganTuksTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PengembanganTuksTask } from '@app/core/models/gen/pengembanganTuksTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-pengembangan-tuks',
  templateUrl: './menu-pengembangan-tuks.component.html',
  styleUrls: ['./menu-pengembangan-tuks.component.less']
})
export class MenuPengembanganTuksComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPengembanganTuksTask = BeritaAcaraPengembanganTuksTask;
  PengembanganTuksTask = PengembanganTuksTask;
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