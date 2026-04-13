import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananChecklist } from '@app/core/models/gen/layananChecklist';
import { LayananType } from '@app/core/models/gen/layananType';
import { PengembanganTersus } from '@app/core/models/gen/pengembanganTersus';
import { PengembanganTersusChecklist } from '@app/core/models/gen/pengembanganTersusChecklist';
import { PengembanganTersusService } from '@app/core/services/sehati/pengembanganTersus.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-pengembangan-tersus-checklist-form',
  templateUrl: './pengembangan-tersus-checklist-form.component.html',
  styleUrls: ['./pengembangan-tersus-checklist-form.component.less']
})
export class PengembanganTersusChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;

  entity: PengembanganTersus;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PengembanganTersus;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.pengembanganTersusService.getAllChecklistsAsync.bind(this.pengembanganTersusService);
  updateChecklistsAsyncFn = this.pengembanganTersusService.updateChecklistsAsync.bind(this.pengembanganTersusService);

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private pengembanganTersusService: PengembanganTersusService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Pengembangan Tersus');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.pengembanganTersusService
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