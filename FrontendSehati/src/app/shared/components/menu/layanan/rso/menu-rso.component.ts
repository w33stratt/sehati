import { Component, Input, Signal, OnInit } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { RsoTask } from '@app/core/models/gen/rsoTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-rso',
  templateUrl: './menu-rso.component.html',
  styleUrls: ['./menu-rso.component.less'],
})
export class MenuRsoComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;

  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  RsoTask = RsoTask;
  SehatiRole = SehatiRole;

  constructor(private sharedService: SharedService) {}

  ngOnInit() {
    this.openMenu = this.sharedService.getOpenMenu();
  }

  onOpenChange(menu: string, isOpen: boolean) {
    if (isOpen) this.sharedService.updateOpenMenu(['layanan', menu]);
    else this.sharedService.setOpenMenu({ ...this.openMenu, [menu]: isOpen });
  }
}
