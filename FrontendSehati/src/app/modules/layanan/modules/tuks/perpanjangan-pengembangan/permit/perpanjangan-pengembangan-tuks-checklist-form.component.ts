import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPengembanganTuks } from '@app/core/models/gen/perpanjanganPengembanganTuks';
import { PerpanjanganPengembanganTuksService } from '@app/core/services/sehati/perpanjanganPengembanganTuks.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pengembangan-tuks-checklist-form',
  templateUrl: './perpanjangan-pengembangan-tuks-checklist-form.component.html',
  styleUrls: ['./perpanjangan-pengembangan-tuks-checklist-form.component.less']
})
export class PerpanjanganPengembanganTuksChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: PerpanjanganPengembanganTuks;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PerpanjanganPengembanganTuks;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.perpanjanganPengembanganTuksService.getAllChecklistsAsync.bind(this.perpanjanganPengembanganTuksService);
  updateChecklistsAsyncFn = this.perpanjanganPengembanganTuksService.updateChecklistsAsync.bind(this.perpanjanganPengembanganTuksService);

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private perpanjanganPengembanganTuksService: PerpanjanganPengembanganTuksService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Perpanjangan Pengembangan Tuks');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.perpanjanganPengembanganTuksService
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