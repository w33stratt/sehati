import { Component, Input, Signal, OnInit } from '@angular/core';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-admin-portal',
  templateUrl: './menu-admin-portal.component.html',
  styleUrls: ['./menu-admin-portal.component.less'],
})
export class MenuAdminPortalComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  SehatiRole = SehatiRole;

  constructor(
    private sharedService: SharedService
  ) { }

  ngOnInit() {
    this.openMenu = this.sharedService.getOpenMenu();
  }

  onOpenChange(menu: string, isOpen: boolean) {
    this.sharedService.setOpenMenu({ ...this.openMenu, [menu]: isOpen });
  }
}