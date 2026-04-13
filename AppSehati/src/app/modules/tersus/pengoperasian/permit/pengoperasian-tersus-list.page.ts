import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PengoperasianTersus } from '@app/core/models/gen/pengoperasianTersus';
import { Query } from '@app/core/models/query';
import { PengoperasianTersusService } from '@app/core/services/sehati/pengoperasianTersus.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-pengoperasian-tersus-list',
  templateUrl: 'pengoperasian-tersus-list.page.html',
  styleUrls: ['pengoperasian-tersus-list.page.scss']
})
export class pengoperasianTersusListPage {

  entities: PengoperasianTersus[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PengoperasianTersusService,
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
    this.router.navigate(['/pengoperasian/permit/'+entityId]);
  }
}
