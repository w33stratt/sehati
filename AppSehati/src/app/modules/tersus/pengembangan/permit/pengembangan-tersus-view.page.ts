import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PengembanganTersusService } from '@app/core/services/sehati/pengembanganTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { PengembanganTersus } from '@app/core/models/gen/pengembanganTersus';
import { LayananType } from '@app/core/models/gen/layananType';

@Component({
  selector: 'app-pengembangan-tersus-view',
  templateUrl: './pengembangan-tersus-view.page.html',
  styleUrls: ['./pengembangan-tersus-view.page.scss'],
})

export class PengembanganTersusViewPage implements OnInit {

  @Input() permitId = Number(this.route.snapshot.paramMap.get('permitId'));
  @Input() tersusId = this.route.snapshot.paramMap.get('tersusId');

  selectedSegment: string = 'detail';
  permit: PengembanganTersus;
  layananType: LayananType = LayananType.PengembanganTersus;

  getAllChecklistsAsyncFn = this.pengembanganTersusService.getAllChecklistsAsync.bind(this.pengembanganTersusService);
  updateChecklistsAsyncFn = this.pengembanganTersusService.updateChecklistsAsync.bind(this.pengembanganTersusService);

  
 

  constructor(
    private route: ActivatedRoute,
    private tersusService: TersusService,
    private pengembanganTersusService: PengembanganTersusService,
  ) { 
    
  }

  ngOnInit() {
  
    this.fetch(this.permitId);
    
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pengembanganTersusService.getAsync(id, { queryType: 'view' });    
    let fetchTersus$ = (tersusId: number) => tersusId? this.tersusService.getAsync(tersusId, { queryType: 'full' }) : of(null);

    fetchEntity$
      .pipe(
        mergeMap((entity) => {
          return forkJoin([fetchTersus$(entity.fkTersusId)]).pipe(
            map(([tersus]) => {
              return {
                entity: entity,
                tersus: tersus,
              };
            })
          );
        })
      )
      .subscribe(({ entity, tersus }) => {
        let permit = entity;
        permit.tersus = tersus;

        this.permit = permit;
      });
  }
}
