import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Service } from '@app/core/models/gen/service';
import { ServiceDocument } from '@app/core/models/gen/serviceDocument';
import { EnvironmentService } from '@app/core/services/environment.service';
import { ServiceService } from '@app/core/services/portal/service.service';
import { ServiceDocumentService } from '@app/core/services/portal/serviceDocument.service';
import { Subject, takeUntil } from 'rxjs';


@Component({
  selector: 'app-services-detail',
  templateUrl: './services-detail.component.html',
  styleUrl: './services-detail.component.less'
})
export class ServicesDetailComponent implements OnInit, OnDestroy {
  $destroyed: Subject<void> = new Subject();

  service: Service;
  serviceDocuments: ServiceDocument[] = [];
  serverUrl: string;

  isServiceLoading: boolean = false;
  isServiceDocumentLoading: boolean = false;

  constructor(
    private serviceService: ServiceService,
    private serviceDocumentService: ServiceDocumentService,
    private environmentService: EnvironmentService,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;
    let serviceId = parseInt(this.route.snapshot.params['serviceId']);

    if (serviceId) {
      this.fetchService(serviceId);
      this.fetchServiceDocument(serviceId);
    }    
  }

  ngOnDestroy() {
    this.$destroyed.next();
    this.$destroyed.complete();
  }

  fetchService(id: number) {
    this.isServiceLoading = true;
    this.serviceService
      .getPublishedByIdAsync(id)
      .pipe(takeUntil(this.$destroyed))
      .subscribe(service => {
        this.service = service;
        this.isServiceLoading = false;
      });
  }

  fetchServiceDocument(serviceId: number): void {
    this.isServiceDocumentLoading = true;
    this.serviceDocumentService
      .getAllPublishedAsync({ serviceId })
      .pipe(takeUntil(this.$destroyed))
      .subscribe((data) => {
        this.serviceDocuments = data;
        this.isServiceDocumentLoading = false;
      });
  }

}
