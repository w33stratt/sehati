import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PengembanganTuks } from '@app/core/models/gen/pengembanganTuks';
import { Query } from '@app/core/models/query';
import { PengembanganTuksService } from '@app/core/services/sehati/pengembanganTuks.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-pengembangan-tuks-list',
  templateUrl: 'pengembangan-tuks-list.page.html',
  styleUrls: ['pengembangan-tuks-list.page.scss']
})
export class pengembanganTuksListPage {

  entities: PengembanganTuks[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PengembanganTuksService,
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
    this.router.navigate(['/pengembangan-tuks/permit/'+entityId]); 
  }
}
