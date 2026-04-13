import { Component, Input, OnInit, Signal } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SiukakTask } from '@app/core/models/gen/siukakTask';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-siukak',
  templateUrl: './menu-siukak.component.html',
  styleUrls: ['./menu-siukak.component.less']
})
export class MenuSiukakComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;

  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  SiukakTask = SiukakTask;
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