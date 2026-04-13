import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { PenyesuaianTersus } from '@app/core/models/gen/penyesuaianTersus';
import { PenyesuaianTersusService } from '@app/core/services/sehati/penyesuaianTersus.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-penyesuaian-tersus-checklist-form',
  templateUrl: './penyesuaian-tersus-checklist-form.component.html',
  styleUrls: ['./penyesuaian-tersus-checklist-form.component.less']
})
export class PenyesuaianTersusChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: PenyesuaianTersus;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;


  layananType: LayananType = LayananType.PenyesuaianTersus;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.penyesuaianTersusService.getAllChecklistsAsync.bind(this.penyesuaianTersusService);
  updateChecklistsAsyncFn = this.penyesuaianTersusService.updateChecklistsAsync.bind(this.penyesuaianTersusService);


  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private penyesuaianTersusService: PenyesuaianTersusService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Penyesuaian Tersus');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.penyesuaianTersusService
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