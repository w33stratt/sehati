import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EnvironmentService } from '@app/core/services/environment.service';
import { SupersetService } from '@app/core/services/portal/superset.service';
import { embedDashboard } from "@superset-ui/embedded-sdk";
import { Subject } from 'rxjs';

@Component({
  selector: 'app-superset-dashboard',
  templateUrl: './superset-dashboard.component.html',
  styleUrls: ['./superset-dashboard.component.less']
})
export class SupersetDashboardComponent implements OnInit, OnDestroy {
  @Input() dashboardId: string;

  destroyed$: Subject<void> = new Subject();
  supersetUrl: string;

  constructor(
    private route: ActivatedRoute,
    private environmentService: EnvironmentService,
    private elementRef: ElementRef,
    private supersetService: SupersetService
  ) {
  }

  ngOnInit(): void {
    this.dashboardId = this.dashboardId || this.route.snapshot.data.dashboardId;
    this.supersetUrl = this.environmentService.getSupersetUrl();
    this.embedSupersetDashboard();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  embedSupersetDashboard(): void {
    const dashboardElement = this.elementRef.nativeElement.querySelector('#dashboard');

    if (dashboardElement) {
      this.supersetService
        .getGuestTokenAsync(this.dashboardId)
        .subscribe({
          next: (token) => {
            embedDashboard({
              id: this.dashboardId,
              supersetDomain: this.supersetUrl,
              mountPoint: document.getElementById('dashboard'),
              fetchGuestToken: async () => token,
              dashboardUiConfig: {
                hideTitle: true,                
                hideChartControls: false,
                hideTab: true,
                filters: {
                  expanded: false,
                }
              },
            });
            
            const iframe = dashboardElement.querySelector('iframe');
            if (iframe) {
              iframe.style['border-width'] = 0;
              iframe.style.width = '100%';
              iframe.style.height = '1000px';
            }
          },
          error: (error) => {
            console.error(error);
          }
        });
    }
  }
}
