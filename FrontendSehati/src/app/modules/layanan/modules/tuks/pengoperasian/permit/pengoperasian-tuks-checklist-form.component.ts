import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananChecklist } from '@app/core/models/gen/layananChecklist';
import { LayananType } from '@app/core/models/gen/layananType';
import { PengoperasianTuks } from '@app/core/models/gen/pengoperasianTuks';
import { PengoperasianTuksChecklist } from '@app/core/models/gen/pengoperasianTuksChecklist';
import { PengoperasianTuksService } from '@app/core/services/sehati/pengoperasianTuks.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-pengoperasian-tuks-checklist-form',
  templateUrl: './pengoperasian-tuks-checklist-form.component.html',
  styleUrls: ['./pengoperasian-tuks-checklist-form.component.less']
})
export class PengoperasianTuksChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  isSmallScreen: boolean = false;
  visible = false;

  layananType: LayananType = LayananType.PengoperasianTuks;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.pengoperasianTuksService.getAllChecklistsAsync.bind(this.pengoperasianTuksService);
  updateChecklistsAsyncFn = this.pengoperasianTuksService.updateChecklistsAsync.bind(this.pengoperasianTuksService);

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private pengoperasianTuksService: PengoperasianTuksService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Pengoperasian Tuks');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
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