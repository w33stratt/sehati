import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { ExternalLink } from '@app/core/models/gen/externalLink';
import { Query } from "@app/core/models/query";
import { EnvironmentService } from "@app/core/services/environment.service";
import { ExternalLinkService } from "@app/core/services/portal/externalLink.service";
import { Subject, forkJoin } from "rxjs";

@Component({
  selector: 'app-other-service-list',
  templateUrl: './other-service-list.component.html',
  styleUrl: './other-service-list.component.less'
})
export class OtherServiceListComponent implements OnInit {
  destroyed$: Subject<void> = new Subject();

  externalLinks: ExternalLink[] = [];
  totalEntities: number;

  serverUrl: string;
  isLoading: boolean;

  query: Query = {
    page: 1,
    perPage: 1000,
    keywords: null,
    sort: 'order',
  }

  constructor(
    private externalLinkService: ExternalLinkService,
    private environmentService: EnvironmentService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;
    this.fetch(this.query);
  }

  fetch(query: Query): void {
    this.isLoading = true;
    let data$ = this.externalLinkService.getAllAsync(query);
    let total$ = this.externalLinkService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.externalLinks = data;
        this.totalEntities = total;
        this.isLoading = false;
      });
  }

}
