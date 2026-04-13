import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Siukak } from '@app/core/models/gen/siukak';
import { Query } from '@app/core/models/query';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-siukak-list',
  templateUrl: './siukak-list.page.html',
  styleUrls: ['./siukak-list.page.scss'],
})
export class SiukakListPage implements OnInit {

  entities: Siukak[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: SiukakService,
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
    this.router.navigate(['/siukak/permit/'+entityId]);
  }

}
