import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PerpanjanganPengembanganTuks } from '@app/core/models/gen/perpanjanganPengembanganTuks';
import { Query } from '@app/core/models/query';
import { PerpanjanganPengembanganTuksService } from '@app/core/services/sehati/perpanjanganPengembanganTuks.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-perpanjangan-pengembangan-tuks-list',
  templateUrl: 'perpanjangan-pengembangan-tuks-list.page.html',
  styleUrls: ['perpanjangan-pengembangan-tuks-list.page.scss']
})
export class PerpanjanganPengembanganTuksListPage {

  entities: PerpanjanganPengembanganTuks[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PerpanjanganPengembanganTuksService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch(): void {
    let checkingData = [];
    this.permitService.getAllAsync(this.query).subscribe((data) => {
      Object.keys(data).forEach(key => {
        checkingData.push(data[key]);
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
    this.router.navigate(['/perpanjangan-pengembangan-tuks/permit/'+entityId]);
  }
}
