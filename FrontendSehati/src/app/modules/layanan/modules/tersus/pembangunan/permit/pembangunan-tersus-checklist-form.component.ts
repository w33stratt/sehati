import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembangunanTersus } from '@app/core/models/gen/pembangunanTersus';
import { PembangunanTersusService } from '@app/core/services/sehati/pembangunanTersus.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-pembangunan-tersus-checklist-form',
  templateUrl: './pembangunan-tersus-checklist-form.component.html',
  styleUrls: ['./pembangunan-tersus-checklist-form.component.less'],
})
export class PembangunanTersusChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: PembangunanTersus;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PembangunanTersus;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.pembangunanTersusService.getAllChecklistsAsync.bind(this.pembangunanTersusService);
  updateChecklistsAsyncFn = this.pembangunanTersusService.updateChecklistsAsync.bind(this.pembangunanTersusService);

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isSmallScreen = event.target.innerWidth <= 600;
  }

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private pembangunanTersusService: PembangunanTersusService
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Pembangunan Tersus');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);

    this.pembangunanTersusService
      .getAsync(this.permitId, { queryType: 'view' })
      .subscribe((entity) => {
        this.entity = entity;
      });

    this.isSmallScreen = window.innerWidth <= 600;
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
