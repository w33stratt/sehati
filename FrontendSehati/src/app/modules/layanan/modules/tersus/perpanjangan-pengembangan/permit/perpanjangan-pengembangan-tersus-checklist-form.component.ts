import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPengembanganTersus } from '@app/core/models/gen/perpanjanganPengembanganTersus';
import { PerpanjanganPengembanganTersusService } from '@app/core/services/sehati/perpanjanganPengembanganTersus.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pengembangan-tersus-checklist-form',
  templateUrl: './perpanjangan-pengembangan-tersus-checklist-form.component.html',
  styleUrls: ['./perpanjangan-pengembangan-tersus-checklist-form.component.less']
})
export class PerpanjanganPengembanganTersusChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: PerpanjanganPengembanganTersus;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PerpanjanganPengembanganTersus;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.perpanjanganPengembanganTersusService.getAllChecklistsAsync.bind(this.perpanjanganPengembanganTersusService);
  updateChecklistsAsyncFn = this.perpanjanganPengembanganTersusService.updateChecklistsAsync.bind(this.perpanjanganPengembanganTersusService);

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private perpanjanganPengembanganTersusService: PerpanjanganPengembanganTersusService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Perpanjangan Pengembangan Tersus');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.perpanjanganPengembanganTersusService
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