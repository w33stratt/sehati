import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PengoperasianTuks } from '@app/core/models/gen/pengoperasianTuks';
import { Query } from '@app/core/models/query';
import { PengoperasianTuksService } from '@app/core/services/sehati/pengoperasianTuks.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-pengoperasian-tuks-list',
  templateUrl: './pengoperasian-tuks-list.page.html',
  styleUrls: ['./pengoperasian-tuks-list.page.scss'],
})
export class PengoperasianTuksListPage implements OnInit {

  entities: PengoperasianTuks[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PengoperasianTuksService,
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
    this.router.navigate(['/tuks/pengoperasian/permit/'+entityId]);
  }

}
