import { Component, Signal, OnInit } from '@angular/core';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-data',
  templateUrl: './menu-data.component.html',
  styleUrls: ['./menu-data.component.less']
})
export class MenuDataComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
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