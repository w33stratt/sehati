import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BeritaAcaraPengembanganTersus } from '@app/core/models/gen/beritaAcaraPengembanganTersus';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPengembanganTersusService } from '@app/core/services/sehati/beritaAcaraPengembanganTersus.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-berita-acara-pengembangan-tersus-list',
  templateUrl: 'berita-acara-pengembangan-tersus-list.page.html',
  styleUrls: ['berita-acara-pengembangan-tersus-list.page.scss']
})
export class BeritaAcaraPengembanganTersusListPage {

  entities: BeritaAcaraPengembanganTersus[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: BeritaAcaraPengembanganTersusService,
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
    this.router.navigate(['/berita-acara-pengembangan/ba/'+entityId]);
  }
}
