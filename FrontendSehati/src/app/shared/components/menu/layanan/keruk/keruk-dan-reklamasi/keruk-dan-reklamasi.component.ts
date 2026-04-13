import { Component, Input, Signal, OnInit } from '@angular/core';
import { KerjaKerukReklamasiTask } from '@app/core/models/gen/kerjaKerukReklamasiTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-keruk-keruk-dan-reklamasi',
  templateUrl: './keruk-dan-reklamasi.component.html',
  styleUrls: ['./keruk-dan-reklamasi.component.less']
})
export class MenuKerukKerukDanReklamasiComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  KerjaKerukReklamasiTask = KerjaKerukReklamasiTask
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