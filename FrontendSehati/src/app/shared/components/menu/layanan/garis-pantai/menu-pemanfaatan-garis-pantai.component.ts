import { Component, Input, Signal, OnInit } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { PemanfaatanGarisPantaiTask } from '@app/core/models/gen/pemanfaatanGarisPantaiTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-pemanfaatan-garis-pantai',
  templateUrl: './menu-pemanfaatan-garis-pantai.component.html',
  styleUrls: ['./menu-pemanfaatan-garis-pantai.component.less'],
})
export class MenuPemanfaatanGarisPantaiComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;

  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  PemanfaatanGarisPantaiTask = PemanfaatanGarisPantaiTask;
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
