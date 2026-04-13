import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPenyesuaianTuksTask } from '@app/core/models/gen/beritaAcaraPenyesuaianTuksTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PenyesuaianTuksTask } from '@app/core/models/gen/penyesuaianTuksTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-penyesuaian-tuks',
  templateUrl: './menu-penyesuaian-tuks.component.html',
  styleUrls: ['./menu-penyesuaian-tuks.component.less']
})
export class MenuPenyesuaianTuksComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPenyesuaianTuksTask = BeritaAcaraPenyesuaianTuksTask;
  PenyesuaianTuksTask = PenyesuaianTuksTask;
  SehatiRole = SehatiRole;

  constructor(
    private sharedService: SharedService
  ) { }

  ngOnInit() {
    this.openMenu = this.sharedService.getOpenMenu();
  }

  onOpenChange(menu: string, isOpen: boolean) {
    if (isOpen)
      this.sharedService.updateOpenMenu(['layanan', menu])
    else
      this.sharedService.setOpenMenu({ ...this.openMenu, [menu]: isOpen });
  } 
}