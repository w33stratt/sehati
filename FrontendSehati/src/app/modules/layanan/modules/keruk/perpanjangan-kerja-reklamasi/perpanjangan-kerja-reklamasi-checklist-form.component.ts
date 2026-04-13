import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { LayananChecklist } from '@app/core/models/gen/layananChecklist';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganKerjaReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaReklamasi.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-kerja-reklamasi-checklist-form',
  templateUrl: './perpanjangan-kerja-reklamasi-checklist-form.component.html',
  styleUrls: ['./perpanjangan-kerja-reklamasi-checklist-form.component.less'],
})
export class PerpanjanganKerjaReklamasiChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;

  entitiy: KerjaReklamasi;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.PerpanjanganKerjaReklamasi;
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
    private permitService: PerpanjanganKerjaReklamasiService,
  ) {}

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Perpanjangan Kerja Reklamasi');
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
