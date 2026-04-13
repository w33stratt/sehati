import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TuksTemporary } from '@app/core/models/gen/tuksTemporary';
import { Query } from '@app/core/models/query';
import { TuksTemporaryService } from '@app/core/services/sehati/tuksTemporary.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-tuks-temporary-list',
  templateUrl: 'tuks-temporary-list.page.html',
  styleUrls: ['tuks-temporary-list.page.scss']
})
export class TuksTemporaryListPage {

  entities: TuksTemporary[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: TuksTemporaryService,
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
    this.router.navigate(['/tuks-temporary/permit/'+entityId]);
  }
}
