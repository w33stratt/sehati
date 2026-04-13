import { Component, Input, Signal, OnInit } from '@angular/core';
import { BeritaAcaraPenyesuaianTersusTask } from '@app/core/models/gen/beritaAcaraPenyesuaianTersusTask';
import { LayananType } from '@app/core/models/gen/layananType';
import { PenyesuaianTersusTask } from '@app/core/models/gen/penyesuaianTersusTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-menu-penyesuaian-tersus',
  templateUrl: './menu-penyesuaian-tersus.component.html',
  styleUrls: ['./menu-penyesuaian-tersus.component.less']
})
export class MenuPenyesuaianTersusComponent implements OnInit {
  openMenu: Signal<{ [key: string]: boolean }>;
  
  @Input() taskTypeDict: { [key: number]: number } = {};
  @Input() taskDetailDict: { [key: string]: number } = {};

  LayananType = LayananType;
  BeritaAcaraPenyesuaianTersusTask = BeritaAcaraPenyesuaianTersusTask;
  PenyesuaianTersusTask = PenyesuaianTersusTask;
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