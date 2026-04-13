import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Rso } from '@app/core/models/gen/rso';
import { Query } from '@app/core/models/query';
import { RsoService } from '@app/core/services/sehati/rso.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-rso-list',
  templateUrl: './rso-list.page.html',
  styleUrls: ['./rso-list.page.scss'],
})
export class RsoListPage implements OnInit {

  entities: Rso[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: RsoService,
    private router: Router
  ) { }

  ngOnInit() {
    this.fetch();
  }

  
  fetch(): void {
    let checkingData = [];
    this.permitService.getAllAsync(this.query).subscribe((data) => {
      Object.keys(data).forEach(key => {
        // if(data[key].lastStatus != 999 && data[key].lastStatus != 777 && data[key].lastStatus != null) {
          checkingData.push(data[key]);
        // }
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
    this.router.navigate(['/rso/rso/'+entityId]);
  }


}
