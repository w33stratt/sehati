import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { LayananCategoryConfig, LayananTypeConfig } from '@app/core/models/layanan.config';
import { EnvironmentService } from "@app/core/services/environment.service";
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-layanan-category-card',
  templateUrl: './layanan-category-card.component.html',
  styleUrl: './layanan-category-card.component.less'
})
export class LayananCategoryCardComponent implements OnInit {
  @Input() title: string;  
  @Input() layananCategoryConfig: LayananCategoryConfig;
  @Input() layananTypeConfig: LayananTypeConfig;
  @Input() templateType: string = 'slimCard';

  SehatiRole = SehatiRole;


  constructor(
    private router: Router,
    private environmentService: EnvironmentService,
    private sharedService: SharedService,
  ) {
  }

  ngOnInit(): void {
  }

  goToList(): void {
    this.sharedService.updateOpenMenu(this.layananTypeConfig.menu);
    this.sharedService.setLayananCategory(this.layananCategoryConfig.category);
    this.router.navigateByUrl(this.layananTypeConfig.listUrl);
  }  
}
