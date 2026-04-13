import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananChecklist } from '@app/core/models/gen/layananChecklist';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPengoperasianTersus } from '@app/core/models/gen/perpanjanganPengoperasianTersus';
import { PerpanjanganPengoperasianTersusChecklist } from '@app/core/models/gen/perpanjanganPengoperasianTersusChecklist';
import { PerpanjanganPengoperasianTersusService } from '@app/core/services/sehati/perpanjanganPengoperasianTersus.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pengoperasian-tersus-checklist-form',
  templateUrl: './perpanjangan-pengoperasian-tersus-checklist-form.component.html',
  styleUrls: ['./perpanjangan-pengoperasian-tersus-checklist-form.component.less']
})
export class PerpanjanganPengoperasianTersusChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: PerpanjanganPengoperasianTersus;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PerpanjanganPengoperasianTersus;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.perpanjanganPengoperasianTersusService.getAllChecklistsAsync.bind(this.perpanjanganPengoperasianTersusService);
  updateChecklistsAsyncFn = this.perpanjanganPengoperasianTersusService.updateChecklistsAsync.bind(this.perpanjanganPengoperasianTersusService);

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private perpanjanganPengoperasianTersusService: PerpanjanganPengoperasianTersusService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Perpanjangan Pengoperasian Tersus');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.perpanjanganPengoperasianTersusService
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