import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananChecklist } from '@app/core/models/gen/layananChecklist';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPengoperasianTuks } from '@app/core/models/gen/perpanjanganPengoperasianTuks';
import { PerpanjanganPengoperasianTuksChecklist } from '@app/core/models/gen/perpanjanganPengoperasianTuksChecklist';
import { PerpanjanganPengoperasianTuksService } from '@app/core/services/sehati/perpanjanganPengoperasianTuks.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pengoperasian-tuks-checklist-form',
  templateUrl: './perpanjangan-pengoperasian-tuks-checklist-form.component.html',
  styleUrls: ['./perpanjangan-pengoperasian-tuks-checklist-form.component.less']
})
export class PerpanjanganPengoperasianTuksChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: PerpanjanganPengoperasianTuks;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PerpanjanganPengoperasianTuks;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.perpanjanganPengoperasianTuksService.getAllChecklistsAsync.bind(this.perpanjanganPengoperasianTuksService);
  updateChecklistsAsyncFn = this.perpanjanganPengoperasianTuksService.updateChecklistsAsync.bind(this.perpanjanganPengoperasianTuksService);

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private perpanjanganPengoperasianTuksService: PerpanjanganPengoperasianTuksService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Perpanjangan Pengoperasian Tuks');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.perpanjanganPengoperasianTuksService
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