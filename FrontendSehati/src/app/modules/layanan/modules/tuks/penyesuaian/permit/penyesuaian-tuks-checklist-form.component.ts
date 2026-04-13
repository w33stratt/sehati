import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { PenyesuaianTuks } from '@app/core/models/gen/penyesuaianTuks';
import { PenyesuaianTuksService } from '@app/core/services/sehati/penyesuaianTuks.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-penyesuaian-tuks-checklist-form',
  templateUrl: './penyesuaian-tuks-checklist-form.component.html',
  styleUrls: ['./penyesuaian-tuks-checklist-form.component.less']
})
export class PenyesuaianTuksChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: PenyesuaianTuks;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;


  layananType: LayananType = LayananType.PenyesuaianTuks;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.penyesuaianTuksService.getAllChecklistsAsync.bind(this.penyesuaianTuksService);
  updateChecklistsAsyncFn = this.penyesuaianTuksService.updateChecklistsAsync.bind(this.penyesuaianTuksService);


  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private penyesuaianTuksService: PenyesuaianTuksService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Penyesuaian Tuks');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.penyesuaianTuksService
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