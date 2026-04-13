import { Component, Input, Signal, OnInit } from '@angular/core';
import { KerjaReklamasiTask } from '@app/core/models/gen/kerjaReklamasiTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-keruk-kerja-reklamasi',
  templateUrl: './kerja-reklamasi.component.html',
  styleUrls: ['./kerja-reklamasi.component.less']
})
export class MenuKerukKerjaReklamasiComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  KerjaReklamasiTask = KerjaReklamasiTask;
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