import { Component, Input, Signal, OnInit } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { PemanfaatanInstalasiPerairanTask } from '@app/core/models/gen/pemanfaatanInstalasiPerairanTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-pba-pemanfaatan-instalasi-perairan',
  templateUrl: './pemanfaatan-instalasi-perairan.component.html',
  styleUrls: ['./pemanfaatan-instalasi-perairan.component.less']
})
export class MenuPBAPemanfaatanInstalasiPerairanComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  PemanfaatanInstalasiPerairanTask = PemanfaatanInstalasiPerairanTask;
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