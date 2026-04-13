import { Component} from '@angular/core';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPembangunanTuks } from '@app/core/models/gen/beritaAcaraPembangunanTuks';
import { BeritaAcaraPembangunanTuksService } from '@app/core/services/sehati/beritaAcaraPembangunanTuks.service';
import { Router } from '@angular/router';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-berita-acara-pembangunan-tuks-list',
  templateUrl: './berita-acara-pembangunan-tuks-list.page.html',
  styleUrls: ['./berita-acara-pembangunan-tuks-list.page.scss'],
})
export class BeritaAcaraPembangunanTuksListPage {

  entities: BeritaAcaraPembangunanTuks[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: BeritaAcaraPembangunanTuksService,
    private router: Router
  ) { }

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
    this.router.navigate(['/tuks/berita-acara-pembangunan/ba/'+entityId]);
  }

}
