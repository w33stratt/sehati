import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BeritaAcaraPembangunanTersus } from '@app/core/models/gen/beritaAcaraPembangunanTersus';
import { PembangunanTersus } from '@app/core/models/gen/pembangunanTersus';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPembangunanTersusService } from '@app/core/services/sehati/beritaAcaraPembangunanTersus.service';
import { PembangunanTersusService } from '@app/core/services/sehati/pembangunanTersus.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-berita-acara-pembangunan-tersus-list',
  templateUrl: 'berita-acara-pembangunan-tersus-list.page.html',
  styleUrls: ['berita-acara-pembangunan-tersus-list.page.scss']
})
export class BeritaAcaraPembangunanTersusListPage {

  entities: BeritaAcaraPembangunanTersus[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: BeritaAcaraPembangunanTersusService,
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
    this.router.navigate(['/berita-acara-pembangunan/ba/'+entityId]);
  }
}
