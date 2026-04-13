import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { Sutt } from '@app/core/models/gen/sutt';
import { SuttService } from '@app/core/services/sehati/sutt.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-sutt-checklist-form',
  templateUrl: './sutt-checklist-form.component.html',
  styleUrls: ['./sutt-checklist-form.component.less'],
})
export class SuttChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;

  entitiy: Sutt;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.Sutt;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.permitService.getAllChecklistsAsync.bind(this.permitService);
  updateChecklistsAsyncFn = this.permitService.updateChecklistsAsync.bind(this.permitService);

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isSmallScreen = event.target.innerWidth <= 600;
  }

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private permitService: SuttService,
  ) {}

  ngOnInit(): void {
    this.sharedService.setTitle(
      'Form Checklist Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan diatas Perairan',
    );
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.permitService.getAsync(this.permitId, { queryType: 'view' }).subscribe((entity) => {
      this.entitiy = entity;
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
