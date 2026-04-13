import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { PemanfaatanGarisPantai } from '@app/core/models/gen/pemanfaatanGarisPantai';
import { PembangunanTersus } from '@app/core/models/gen/pembangunanTersus';
import { PemanfaatanGarisPantaiService } from '@app/core/services/sehati/pemanfaatanGarisPantai.service';
import { PembangunanTersusService } from '@app/core/services/sehati/pembangunanTersus.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-pemanfaatan-garis-pantai-checklist-form',
  templateUrl: './pemanfaatan-garis-pantai-checklist-form.component.html',
  styleUrls: ['./pemanfaatan-garis-pantai-checklist-form.component.less'],
})
export class PemanfaatanGarisPantaiChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: PemanfaatanGarisPantai;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PemanfaatanGarisPantai;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.pemanfaatanGarisPantaiService.getAllChecklistsAsync.bind(this.pemanfaatanGarisPantaiService);
  updateChecklistsAsyncFn = this.pemanfaatanGarisPantaiService.updateChecklistsAsync.bind(this.pemanfaatanGarisPantaiService);

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isSmallScreen = event.target.innerWidth <= 600;
  }

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private pemanfaatanGarisPantaiService: PemanfaatanGarisPantaiService
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Pemanfaatan Garis Pantai');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);

    this.pemanfaatanGarisPantaiService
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
