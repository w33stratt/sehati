import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LayananType } from '@app/core/models/gen/layananType';
import { Rso } from '@app/core/models/gen/rso';
import { RsoService } from '@app/core/services/sehati/rso.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-ros-checklist-form',
  templateUrl: './rso-checklist-form.component.html',
  styleUrls: ['./rso-checklist-form.component.less'],
})
export class RsoChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: Rso;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.Rso;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.rsoService.getAllChecklistsAsync.bind(
    this.rsoService
  );
  updateChecklistsAsyncFn = this.rsoService.updateChecklistsAsync.bind(
    this.rsoService
  );

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isSmallScreen = event.target.innerWidth <= 600;
  }

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private rsoService: RsoService
  ) {}

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist RSO');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);

    this.rsoService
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
