import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BeritaAcaraPerpanjanganPengoperasianTersus } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersus';
import { BeritaAcaraPerpanjanganPengoperasianTuks } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuks';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPerpanjanganPengoperasianTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTersus.service';
import { BeritaAcaraPerpanjanganPengoperasianTuksService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTuks.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-berita-acara-perpanjangan-pengoperasian-tuks-list',
  templateUrl: 'berita-acara-perpanjangan-pengoperasian-tuks-list.page.html',
  styleUrls: ['berita-acara-perpanjangan-pengoperasian-tuks-list.page.scss']
})
export class BeritaAcaraPerpanjanganPengoperasianTuksListPage {

  entities: BeritaAcaraPerpanjanganPengoperasianTuks[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: BeritaAcaraPerpanjanganPengoperasianTuksService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch(): void {
    let checkingData = [];
    this.permitService.getAllAsync(this.query).subscribe((data) => {
      Object.keys(data).forEach(key => {
        if(data[key].lastStatus != 999 && data[key].lastStatus != 777 && data[key].lastStatus != null) {
          checkingData.push(data[key]);
        }
      });
      if (checkingData.length > 0) {
        this.entities.push(...checkingData);
        this.query.page++;
      }
    });
  }

  onIonInfinite(ev) {
    this.fetch();
    setTimeout(() => {
      (ev as InfiniteScrollCustomEvent).target.complete();
    }, 500);
  }

  view(entityId) {
    this.router.navigate(['/berita-acara-perpanjangan-pengoperasian-tuks/ba/'+entityId]);
  }
}
