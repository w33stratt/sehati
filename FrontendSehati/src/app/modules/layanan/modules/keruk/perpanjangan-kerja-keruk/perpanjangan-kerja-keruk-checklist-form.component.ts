import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { LayananChecklist } from '@app/core/models/gen/layananChecklist';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganKerjaKerukService } from '@app/core/services/sehati/perpanjanganKerjaKeruk.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-kerja-keruk-checklist-form',
  templateUrl: './perpanjangan-kerja-keruk-checklist-form.component.html',
  styleUrls: ['./perpanjangan-kerja-keruk-checklist-form.component.less'],
})
export class PerpanjanganKerjaKerukChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;

  entitiy: KerjaKeruk;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PerpanjanganKerjaKeruk;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.pjKerjaKerukService.getAllChecklistsAsync.bind(
    this.pjKerjaKerukService,
  );
  updateChecklistsAsyncFn = this.pjKerjaKerukService.updateChecklistsAsync.bind(
    this.pjKerjaKerukService,
  );

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isSmallScreen = event.target.innerWidth <= 600;
  }

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private pjKerjaKerukService: PerpanjanganKerjaKerukService,
  ) {}

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Perpanjangan Kerja Keruk');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.pjKerjaKerukService.getAsync(this.permitId, { queryType: 'view' }).subscribe((entity) => {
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
