import { Component, OnDestroy, OnInit, ViewEncapsulation } from "@angular/core";
import { EnvironmentService } from "@app/core/services/environment.service";

@Component({
  selector: 'app-api-doc',
  templateUrl: './api-doc.component.html',
  styleUrls: ['./api-doc.component.less'],
  encapsulation: ViewEncapsulation.None
})
export class ApiDocComponent implements OnInit, OnDestroy {
  apiDescriptionUrl: string = 'assets/api/maritim-hub.json';
  basePath: string = 'api-doc';

  constructor(
    private environmentService: EnvironmentService
  ) { }

  ngOnInit(): void {
    this.apiDescriptionUrl = this.environmentService.getOpenApiUrl();
  }

  ngOnDestroy(): void {
  }
}