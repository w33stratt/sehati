import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-pembangunan-tuks-checklist-form',
  templateUrl: './pembangunan-tuks-checklist-form.component.html',
  styleUrls: ['./pembangunan-tuks-checklist-form.component.less'],
})
export class PembangunanTuksChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: PembangunanTuks;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PembangunanTuks;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.pembangunanTuksService.getAllChecklistsAsync.bind(this.pembangunanTuksService);
  updateChecklistsAsyncFn = this.pembangunanTuksService.updateChecklistsAsync.bind(this.pembangunanTuksService);

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isSmallScreen = event.target.innerWidth <= 600;
  }

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private pembangunanTuksService: PembangunanTuksService
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Pembangunan Tuks');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);

    this.pembangunanTuksService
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
