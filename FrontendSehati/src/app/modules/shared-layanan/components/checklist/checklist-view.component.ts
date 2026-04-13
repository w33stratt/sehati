import { Component, Input, OnInit } from '@angular/core';
import { ILayananChecklist } from '@app/core/models/gen/iLayananChecklist';
import { LayananChecklist } from '@app/core/models/gen/layananChecklist';
import { LayananType } from '@app/core/models/gen/layananType';
import { LayananChecklistService } from '@app/core/services/sehati/layananChecklist.service';
import { forkJoin, Observable } from 'rxjs';

@Component({
  selector: 'app-checklist-view',
  templateUrl: './checklist-view.component.html',
  styleUrls: ['./checklist-view.component.less'],
})
export class ChecklistViewComponent implements OnInit {
  @Input() entityId: number;
  @Input() getAllFn: (id: number, query: any) => Observable<ILayananChecklist<any, any>[]>;
  @Input() layananType: LayananType;

  isLoading: boolean = false;
  checklists: ILayananChecklist<any, any>[] = [];
  layananChecklists: LayananChecklist[] = [];

  constructor(private layananChecklistService: LayananChecklistService) { }

  ngOnInit(): void {
    this.fetchChecklists(this.entityId, this.layananType);
  }

  fetchChecklists(entityId: number, layananType: LayananType): void {
    let layananChecklists$ = this.layananChecklistService.getAllAsync({
      type: layananType,
      sort: 'order',
    });

    let checklists$ = this.getAllFn(entityId, {});

    this.isLoading = true;
    forkJoin([layananChecklists$, checklists$])
      .subscribe(([layananChecklists, checklists]) => {
        this.checklists = checklists;
        this.layananChecklists = layananChecklists;
        this.isLoading = false;
      });
  }
}
