import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '@app/core/models/gen/company';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { LayananType } from '@app/core/models/gen/layananType';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-kerja-keruk-checklist-form',
  templateUrl: './kerja-keruk-checklist-form.component.html',
  styleUrls: ['./kerja-keruk-checklist-form.component.less'],
})
export class KerjaKerukChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;

  entitiy: KerjaKeruk;
  company: Company;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.KerjaKeruk;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.izinKerjaKerukService.getAllChecklistsAsync.bind(
    this.izinKerjaKerukService,
  );
  updateChecklistsAsyncFn = this.izinKerjaKerukService.updateChecklistsAsync.bind(
    this.izinKerjaKerukService,
  );

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isSmallScreen = event.target.innerWidth <= 600;
  }

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private izinKerjaKerukService: KerjaKerukService,
  ) {}

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Persetujuan Pekerjaan Pengerukan');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);
    this.izinKerjaKerukService
      .getAsync(this.permitId, { queryType: 'view' })
      .subscribe((entity) => {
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
