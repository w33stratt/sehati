import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPembangunanTuks } from '@app/core/models/gen/perpanjanganPembangunanTuks';
import { PerpanjanganPembangunanTuksService } from '@app/core/services/sehati/perpanjanganPembangunanTuks.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pembangunan-tuks-checklist-form',
  templateUrl: './perpanjangan-pembangunan-tuks-checklist-form.component.html',
  styleUrls: ['./perpanjangan-pembangunan-tuks-checklist-form.component.less']
})
export class PerpanjanganPembangunanTuksChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: PerpanjanganPembangunanTuks;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PerpanjanganPembangunanTuks;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.perpanjanganPembangunanTuksService.getAllChecklistsAsync.bind(this.perpanjanganPembangunanTuksService);
  updateChecklistsAsyncFn = this.perpanjanganPembangunanTuksService.updateChecklistsAsync.bind(this.perpanjanganPembangunanTuksService);

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private perpanjanganPembangunanTuksService: PerpanjanganPembangunanTuksService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Perpanjangan Pembangunan Tuks');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.perpanjanganPembangunanTuksService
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