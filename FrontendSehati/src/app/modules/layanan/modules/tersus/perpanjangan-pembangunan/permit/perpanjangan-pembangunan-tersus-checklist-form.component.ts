import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPembangunanTersus } from '@app/core/models/gen/perpanjanganPembangunanTersus';
import { PerpanjanganPembangunanTersusService } from '@app/core/services/sehati/perpanjanganPembangunanTersus.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pembangunan-tersus-checklist-form',
  templateUrl: './perpanjangan-pembangunan-tersus-checklist-form.component.html',
  styleUrls: ['./perpanjangan-pembangunan-tersus-checklist-form.component.less']
})
export class PerpanjanganPembangunanTersusChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: PerpanjanganPembangunanTersus;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PerpanjanganPembangunanTersus;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.perpanjanganPembangunanTersusService.getAllChecklistsAsync.bind(this.perpanjanganPembangunanTersusService);
  updateChecklistsAsyncFn = this.perpanjanganPembangunanTersusService.updateChecklistsAsync.bind(this.perpanjanganPembangunanTersusService);

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private perpanjanganPembangunanTersusService: PerpanjanganPembangunanTersusService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Perpanjangan Pembangunan Tersus');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.perpanjanganPembangunanTersusService
      .getAsync(this.permitId, { queryType: 'view' })
      .subscribe(entity => {
        this.entity = entity;
        this.company = entity.company;
      });
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  openFormCheck(): void {
    this.visible = true;
  }

  closeFormCheck(): void {
    this.visible = false;
  }
}