import { Location } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LayananType } from '@app/core/models/gen/layananType';
import { BeritaAcaraPerpanjanganPengoperasianTuksService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTuks.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-berita-acara-perpanjangan-pengoperasian-tuks-checklist-form',
  templateUrl: './berita-acara-perpanjangan-pengoperasian-tuks-checklist-form.component.html',
  styleUrls: ['./berita-acara-perpanjangan-pengoperasian-tuks-checklist-form.component.less'],
})
export class BeritaAcaraPerpanjanganPengoperasianTuksChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  beritaAcaraId: number;
  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.BaPerpanjanganPengoperasianTuks;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.baService.getAllChecklistsAsync.bind(this.baService);
  updateChecklistsAsyncFn = this.baService.updateChecklistsAsync.bind(this.baService);

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isSmallScreen = event.target.innerWidth <= 600;
  }

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private baService: BeritaAcaraPerpanjanganPengoperasianTuksService
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Berita Acara Perpanjangan Pengoperasian Tuks');
    this.beritaAcaraId = parseInt(this.route.snapshot.params['baId']);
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
