import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PembangunanTersus } from '@app/core/models/gen/pembangunanTersus';
import { PerpanjanganPembangunanTersus } from '@app/core/models/gen/perpanjanganPembangunanTersus';
import { PerpanjanganPembangunanTuks } from '@app/core/models/gen/perpanjanganPembangunanTuks';
import { Query } from '@app/core/models/query';
import { PembangunanTersusService } from '@app/core/services/sehati/pembangunanTersus.service';
import { PerpanjanganPembangunanTersusService } from '@app/core/services/sehati/perpanjanganPembangunanTersus.service';
import { PerpanjanganPembangunanTuksService } from '@app/core/services/sehati/perpanjanganPembangunanTuks.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-perpanjangan-pembangunan-tuks-list',
  templateUrl: 'perpanjangan-pembangunan-tuks-list.page.html',
  styleUrls: ['perpanjangan-pembangunan-tuks-list.page.scss']
})
export class PerpanjanganPembangunanTuksListPage {

  entities: PerpanjanganPembangunanTuks[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PerpanjanganPembangunanTuksService,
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
    this.router.navigate(['/perpanjangan-pembangunan-tuks/permit/'+entityId]);
  }
}
