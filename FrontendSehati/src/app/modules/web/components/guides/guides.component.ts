import { Component, OnInit, inject, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Location } from "@angular/common";
import { Query } from "@app/core/models/query";
import { forkJoin } from "rxjs";
import { Tutorial } from "@app/core/models/gen/tutorial";
import { TutorialService } from "@app/core/services/portal/tutorial.service";
import { EnvironmentService } from "@app/core/services/environment.service";
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-guides',
  templateUrl: './guides.component.html',
  styleUrl: './guides.component.less'
})
export class GuidesComponent implements OnInit {

  videos: Tutorial[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 1000,
    sort: 'order',
  }

  defaultSort: string = 'order';
  isLoading: boolean = true;
  servicePortalUrl: string;

  constructor(
    private location: Location,
    private tutorialService: TutorialService,
    private environmentService: EnvironmentService,
    private modalService: NzModalService
  ) {
  }

  ngOnInit(): void {
    this.servicePortalUrl = this.environmentService.getEnvironment().servicePortalUrl;
    this.fetch(this.query);
  }

  fetch(query: Query): void {
    this.isLoading = true;
    let data$ = this.tutorialService.getAllPublishedAsync(query);
    let total$ = this.tutorialService.countPublishedAsync(query);

    forkJoin([data$, total$])
      .subscribe({
        next: ([data, total]) => {
          this.videos = data;
          this.totalEntities = total;
          this.isLoading = false;
        },
        error: (error) => {
          this.isLoading = false;
        }
      });
  }

  openModal(item: Tutorial): void {
    const modalRef = this.modalService.create({
      nzTitle: item.name,
      nzContent: `<video src="${this.servicePortalUrl + '/tutorial/download/' + item.video.url}" controls width="100%" height="auto"></video>`,
      nzWidth: 800,
      nzFooter: null
    });
  }

  back(): void {
    this.location.back();
  }

  handleError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = 'assets/images/no-image/no-image-medium.jpg';  // Set gambar default
  }

  skeletonArray = Array(8).fill(0);

}

