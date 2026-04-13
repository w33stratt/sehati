import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { Salvage } from '@app/core/models/gen/salvage';
import { SalvageService } from '@app/core/services/sehati/salvage.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-salvage-checklist-form',
  templateUrl: './salvage-checklist-form.component.html',
  styleUrls: ['./salvage-checklist-form.component.less'],
})
export class SalvageChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;

  entitiy: Salvage;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.Salvage;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.salvageService.getAllChecklistsAsync.bind(this.salvageService);
  updateChecklistsAsyncFn = this.salvageService.updateChecklistsAsync.bind(this.salvageService);

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isSmallScreen = event.target.innerWidth <= 600;
  }

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private salvageService: SalvageService,
  ) {}

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Salvage dan atau Pekerjaan Bawah Air');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.salvageService.getAsync(this.permitId, { queryType: 'view' }).subscribe((entity) => {
      this.entitiy = entity;
      this.company = entity.company;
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
