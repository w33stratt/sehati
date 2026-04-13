import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LayananType } from '@app/core/models/gen/layananType';
import { Siukak } from '@app/core/models/gen/siukak';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import { SharedService } from '@app/core/services/shared.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-siukak-checklist-form',
  templateUrl: './siukak-checklist-form.component.html',
  styleUrls: ['./siukak-checklist-form.component.less']
})
export class SiukakChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permitId: number;
  entity: Siukak;

  visible = false;
  isSmallScreen: boolean = false;

  layananType: LayananType = LayananType.Siukak;
  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.permitService.getAllChecklistsAsync.bind(this.permitService);
  updateChecklistsAsyncFn = this.permitService.updateChecklistsAsync.bind(this.permitService);

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sharedService: SharedService,
    private permitService: SiukakService,
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Checklist Siukak');
    this.permitId = parseInt(this.route.snapshot.params['permitId']);

    this.permitId && this.permitService
      .getAsync(this.permitId, { queryType: 'view' })
      .subscribe(entity => {
        this.entity = entity;
      });
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  openFormCheck(): void {
    this.visible = true;
  }

  closeFormCheck(): void {
    this.visible = false;
  }
}