import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { LayananType } from '@app/core/models/gen/layananType';
import { KerjaReklamasiService } from '@app/core/services/sehati/kerjaReklamasi.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-kerja-reklamasi-checklist-form',
  templateUrl: './kerja-reklamasi-checklist-form.component.html',
  styleUrls: ['./kerja-reklamasi-checklist-form.component.less'],
})
export class KerjaReklamasiChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;

  entitiy: KerjaReklamasi;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.KerjaReklamasi;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.KerjaReklamasiService.getAllChecklistsAsync.bind(
    this.KerjaReklamasiService,
  );
  updateChecklistsAsyncFn = this.KerjaReklamasiService.updateChecklistsAsync.bind(
    this.KerjaReklamasiService,
  );

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isSmallScreen = event.target.innerWidth <= 600;
  }

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private KerjaReklamasiService: KerjaReklamasiService,
  ) {}

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Persetujuan Pekerjaan Reklamasi');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.KerjaReklamasiService.getAsync(this.permitId, { queryType: 'view' }).subscribe(
      (entity) => {
        this.entitiy = entity;
        this.company = entity.company;
      },
    );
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
