import { Component, Input, Signal, OnInit } from '@angular/core';
import { EblankoTask } from '@app/core/models/gen/eblankoTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-passenger-vessel-voyage',
  templateUrl: './menu-passenger-vessel-voyage.component.html',
  styleUrls: ['./menu-passenger-vessel-voyage.component.less'],
})
export class MenuPassengerVesselVoyageComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;

  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  SehatiRole = SehatiRole;
  EblankoTask = EblankoTask;

  constructor(private sharedService: SharedService) { }

  ngOnInit() {
    this.openMenu = this.sharedService.getOpenMenu();
  }

  onOpenChange(menu: string, isOpen: boolean) {
    if (isOpen) this.sharedService.updateOpenMenu(['layanan', menu]);
    else this.sharedService.setOpenMenu({ ...this.openMenu, [menu]: isOpen });
  }
}
