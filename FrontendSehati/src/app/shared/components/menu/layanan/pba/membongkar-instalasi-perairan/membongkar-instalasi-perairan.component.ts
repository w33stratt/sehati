import { Component, Input, Signal, OnInit } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembongkaranInstalasiPerairanTask } from '@app/core/models/gen/pembongkaranInstalasiPerairanTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-pba-pembongkaran-instalasi-perairan',
  templateUrl: './membongkar-instalasi-perairan.component.html',
  styleUrls: ['./membongkar-instalasi-perairan.component.less']
})
export class MenuPBAPembongkaranInstalasiPerairanComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;

  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  PembongkaranInstalasiPerairanTask = PembongkaranInstalasiPerairanTask;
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
