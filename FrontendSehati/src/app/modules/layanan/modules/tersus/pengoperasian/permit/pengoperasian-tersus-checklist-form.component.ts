import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananChecklist } from '@app/core/models/gen/layananChecklist';
import { LayananType } from '@app/core/models/gen/layananType';
import { PengoperasianTersus } from '@app/core/models/gen/pengoperasianTersus';
import { PengoperasianTersusChecklist } from '@app/core/models/gen/pengoperasianTersusChecklist';
import { PengoperasianTersusService } from '@app/core/services/sehati/pengoperasianTersus.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-pengoperasian-tersus-checklist-form',
  templateUrl: './pengoperasian-tersus-checklist-form.component.html',
  styleUrls: ['./pengoperasian-tersus-checklist-form.component.less']
})
export class PengoperasianTersusChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  isSmallScreen: boolean = false;
  visible = false;

  layananType: LayananType = LayananType.PengoperasianTersus;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.pengoperasianTersusService.getAllChecklistsAsync.bind(this.pengoperasianTersusService);
  updateChecklistsAsyncFn = this.pengoperasianTersusService.updateChecklistsAsync.bind(this.pengoperasianTersusService);

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private pengoperasianTersusService: PengoperasianTersusService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Pengoperasian Tersus');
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