import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PerpanjanganPengembanganTersus } from '@app/core/models/gen/perpanjanganPengembanganTersus';
import { Query } from '@app/core/models/query';
import { PerpanjanganPengembanganTersusService } from '@app/core/services/sehati/perpanjanganPengembanganTersus.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-perpanjangan-pengembangan-tersus-list',
  templateUrl: 'perpanjangan-pengembangan-tersus-list.page.html',
  styleUrls: ['perpanjangan-pengembangan-tersus-list.page.scss']
})
export class PerpanjanganPengembanganTersusListPage {

  entities: PerpanjanganPengembanganTersus[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PerpanjanganPengembanganTersusService,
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
    this.router.navigate(['/perpanjangan-pengembangan/permit/'+entityId]);
  }
}
