import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Announcement } from '@app/core/models/gen/announcement';
import { EnvironmentService } from "@app/core/services/environment.service";
import { Subject } from 'rxjs';

@Component({
  selector: 'app-announcement-card',
  templateUrl: './announcement-card.component.html',
  styleUrl: './announcement-card.component.less'
})
export class AnnouncementCardComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  serverUrl: string;

  @Input() announcement: Announcement;
  @Output() close: EventEmitter<void> = new EventEmitter<void>();
  
  constructor(
        private environmentService: EnvironmentService,
  ) { }

  ngOnInit(): void {
    console.log(this.announcement);
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;

  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  onClose(): void {
    this.close.emit();
  }
}
