import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BeritaAcaraPerpanjanganPengembanganTersus } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersus';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPerpanjanganPengembanganTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengembanganTersus.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-berita-acara-perpanjangan-pengembangan-tersus-list',
  templateUrl: 'berita-acara-perpanjangan-pengembangan-tersus-list.page.html',
  styleUrls: ['berita-acara-perpanjangan-pengembangan-tersus-list.page.scss']
})
export class BeritaAcaraPerpanjanganPengembanganTersusListPage {

  entities: BeritaAcaraPerpanjanganPengembanganTersus[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: BeritaAcaraPerpanjanganPengembanganTersusService,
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
    this.router.navigate(['/berita-acara-perpanjangan-pengembangan/ba/'+entityId]);
  }
}
