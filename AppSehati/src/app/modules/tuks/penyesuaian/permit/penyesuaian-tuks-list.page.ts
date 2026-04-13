import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PenyesuaianTuks } from '@app/core/models/gen/penyesuaianTuks';
import { Query } from '@app/core/models/query';
import { PenyesuaianTuksService } from '@app/core/services/sehati/penyesuaianTuks.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-penyesuaian-tuks-list',
  templateUrl: 'penyesuaian-tuks-list.page.html',
  styleUrls: ['penyesuaian-tuks-list.page.scss']
})
export class PenyesuaianTuksListPage {

  entities: PenyesuaianTuks[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PenyesuaianTuksService,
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
    this.router.navigate(['/penyesuaian-tuks/permit/'+entityId]);
  }
}
