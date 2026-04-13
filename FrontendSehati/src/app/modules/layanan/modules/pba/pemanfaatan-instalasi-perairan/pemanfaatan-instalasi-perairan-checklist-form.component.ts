import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { LayananType } from '@app/core/models/gen/layananType';
import { PemanfaatanInstalasiPerairan } from '@app/core/models/gen/pemanfaatanInstalasiPerairan';
import { PemanfaatanInstalasiPerairanService } from '@app/core/services/sehati/pemanfaatanInstalasiPerairan.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-pemanfaatan-instalasi-perairan-checklist-form',
  templateUrl: './pemanfaatan-instalasi-perairan-checklist-form.component.html',
  styleUrls: ['./pemanfaatan-instalasi-perairan-checklist-form.component.less'],
})
export class PemanfaatanInstalasiPerairanChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;

  entitiy: PemanfaatanInstalasiPerairan;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PemanfaatanInstalasiPerairan;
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
    private permitService: PemanfaatanInstalasiPerairanService,
  ) {}

  ngOnInit(): void {
    this.sharedService.setTitle(
      'Form Checklist Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan atau Instalasi',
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
