import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BeritaAcaraPengembanganTuks } from '@app/core/models/gen/beritaAcaraPengembanganTuks';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPengembanganTuksService } from '@app/core/services/sehati/beritaAcaraPengembanganTuks.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-berita-acara-pengembangan-tuks-list',
  templateUrl: './berita-acara-pengembangan-tuks-list.page.html',
  styleUrls: ['./berita-acara-pengembangan-tuks-list.page.scss'],
})
export class BeritaAcaraPengembanganTuksListPage implements OnInit {


  entities: BeritaAcaraPengembanganTuks[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: BeritaAcaraPengembanganTuksService,
    private router: Router
  ) { }

  ngOnInit() {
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
    this.router.navigate(['/tuks/berita-acara-pengembangan/ba/'+entityId]);
  }

}
