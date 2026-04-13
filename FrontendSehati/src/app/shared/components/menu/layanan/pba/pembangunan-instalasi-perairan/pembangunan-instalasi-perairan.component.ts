import { Component, Input, Signal, OnInit } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembangunanInstalasiPerairanTask } from '@app/core/models/gen/pembangunanInstalasiPerairanTask';
import { PembangunanTersusTask } from '@app/core/models/gen/pembangunanTersusTask';
import { SalvageTask } from '@app/core/models/gen/salvageTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-pba-pembangunan-instalasi-perairan',
  templateUrl: './pembangunan-instalasi-perairan.component.html',
  styleUrls: ['./pembangunan-instalasi-perairan.component.less']
})
export class MenuPBAPembangunanInstalasiPerairanComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  PembangunanInstalasiPerairanTask = PembangunanInstalasiPerairanTask;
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