import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananChecklist } from '@app/core/models/gen/layananChecklist';
import { LayananType } from '@app/core/models/gen/layananType';
import { PengembanganTuks } from '@app/core/models/gen/pengembanganTuks';
import { PengembanganTuksChecklist } from '@app/core/models/gen/pengembanganTuksChecklist';
import { PengembanganTuksService } from '@app/core/services/sehati/pengembanganTuks.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-pengembangan-tuks-checklist-form',
  templateUrl: './pengembangan-tuks-checklist-form.component.html',
  styleUrls: ['./pengembangan-tuks-checklist-form.component.less']
})
export class PengembanganTuksChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;

  entity: PengembanganTuks;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PengembanganTuks;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.pengembanganTuksService.getAllChecklistsAsync.bind(this.pengembanganTuksService);
  updateChecklistsAsyncFn = this.pengembanganTuksService.updateChecklistsAsync.bind(this.pengembanganTuksService);

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private pengembanganTuksService: PengembanganTuksService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Pengembangan Tuks');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.pengembanganTuksService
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