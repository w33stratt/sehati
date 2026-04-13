import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PembangunanTersus } from '@app/core/models/gen/pembangunanTersus';
import { PerpanjanganPembangunanTersus } from '@app/core/models/gen/perpanjanganPembangunanTersus';
import { Query } from '@app/core/models/query';
import { PembangunanTersusService } from '@app/core/services/sehati/pembangunanTersus.service';
import { PerpanjanganPembangunanTersusService } from '@app/core/services/sehati/perpanjanganPembangunanTersus.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-perpanjangan-pembangunan-tersus-list',
  templateUrl: 'perpanjangan-pembangunan-tersus-list.page.html',
  styleUrls: ['perpanjangan-pembangunan-tersus-list.page.scss']
})
export class PerpanjanganPembangunanTersusListPage {

  entities: PerpanjanganPembangunanTersus[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PerpanjanganPembangunanTersusService,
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
    this.router.navigate(['/perpanjangan-pembangunan/permit/'+entityId]);
  }
}
