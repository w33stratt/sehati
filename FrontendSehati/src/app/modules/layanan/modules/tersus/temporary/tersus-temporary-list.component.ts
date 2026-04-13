import { Component, OnDestroy, OnInit, ViewContainerRef } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { Tersus } from "@app/core/models/gen/tersus";
import { TersusTemporary } from "@app/core/models/gen/tersusTemporary";
import { Query } from "@app/core/models/query";
import { TersusTemporaryService } from "@app/core/services/sehati/tersusTemporary.service";
import { SharedService } from "@app/core/services/shared.service";
import { getAllTersusDocumentTypesForTemporary } from "@app/modules/layanan/configs/tersus/tersus-document.config";
import { ApprovalAction } from "@app/modules/shared-layanan/components/approve-task/approve-task-configuration";
import { ApproveTaskComponent } from "@app/modules/shared-layanan/components/approve-task/approve-task.component";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Observable, Subject, catchError, debounceTime, filter, forkJoin, mergeMap, of, takeUntil, tap } from "rxjs";
import { TersusViewComponent } from "../components/tersus-view.component";
import { TersusService } from "@app/core/services/sehati/tersus.service";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";

@Component({
  selector: 'app-tersus-temporary-list',
  templateUrl: './tersus-temporary-list.component.html',
  styleUrl: './tersus-temporary-list.component.less'
})
export class TersusTemporaryListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: TersusTemporary[] = [];
  totalEntities: number;
  tersusData: Map<number, Tersus> = new Map<number, Tersus>();

  query: Query = {
    page: 1,
    perPage: 20,
    sort: '-id'
  };

  defaultSort: string = '-id';
  isLoading: boolean = false;
  isFirstLoading: boolean = true;
  isSubmitting: boolean = false;

  SehatiRole = SehatiRole;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tersusService: TersusService,
    private tersusTemporaryService: TersusTemporaryService,
    private sharedService: SharedService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private notification: NzNotificationService,
  ) {

  }
  ngOnInit(): void {
    this.sharedService.setTitle('Tersus Sementara');
    this.setQueryParamsListener();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroyed$))
      .subscribe(params => {
        let { page, perPage, keywords, sort, ...rest } = params;

        this.query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          keywords: keywords,
          ...rest
        };

        this.fetch(this.query);
      });
  }

  fetch(query: Query): void {
    this.isLoading = true;

    let data$ = this.tersusTemporaryService.getAllAsync(query);
    let total$ = this.tersusTemporaryService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.entities = data;
        this.entities.forEach(entity => {
          this.tersusData.set(entity.id, JSON.parse(entity.data));
        });
        this.totalEntities = total;
        this.isLoading = false;
      });
  }

  onQueryParamsChange(params: NzTableQueryParams): void {
    if (this.isFirstLoading) {
      this.isFirstLoading = false;
      return;
    }

    this.query.page = params.pageIndex;
    this.query.perPage = params.pageSize;
    this.query.sort = getNzSortString(params) || this.defaultSort;

    let queryParams = { page: this.query.page, perPage: this.query.perPage, sort: this.query.sort };
    this.router.navigate([], { queryParams: queryParams, queryParamsHandling: 'merge' })
  }

  onFilterChange(filter: any): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  onSubmit(id: number) {
    if (id) {
      this.isSubmitting = true;
      this.tersusTemporaryService.submitAsync(id).subscribe({
        next: (res) => {
          this.notification.success(null, 'Penyimpanan berhasil.')
          this.fetch(this.query);
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        }
      })
      this.isSubmitting = false;
    }
  }

  showApprovalModal(entity: TersusTemporary): void {
    let modal = this.modalService.create<ApproveTaskComponent>({
      nzTitle: `Form Approval Tersus Sementara`,
      nzContent: ApproveTaskComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.approvalAction = ApprovalAction.None;
    instance.taskId = "0";
    instance.approvalSave
      .pipe(
        takeUntil(instance.destroyed$),
        tap(model => model === null && modal.close()),
        filter(model => model !== null),   
        mergeMap((model) =>
          this.tersusTemporaryService.approveAsync(entity.id, model).pipe(
            catchError(err => { 
              instance.isSubmitting = false;
              return this.catchError(err);
            })
          )
        ),             
        filter(res => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Persetujuan berhasil disimpan.');
          this.fetch(this.query);
          this.sharedService.refreshTaskCount();
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        }
      });
  }

  view(entity: TersusTemporary): void {
    let showViewModal = (tersus: Tersus) => {
      let modal = this.modalService.create<TersusViewComponent>({
        nzTitle: 'Lihat Tersus Sementara',
        nzContent: TersusViewComponent,
        nzViewContainerRef: this.viewContainerRef,
        nzWidth: '75%',
      });

      modal.getContentComponent().tersus = tersus;
      modal.getContentComponent().documentTypes = getAllTersusDocumentTypesForTemporary();
      modal.getContentComponent().updateData(tersus, null);
    }

    if (entity.fkTersusId) {
      this.tersusService
        .getAsync(entity.fkTersusId, { queryType: 'full' })
        .subscribe(tersus => {
          showViewModal(tersus);
        });
    } else {
      showViewModal(JSON.parse(entity.data));
    }
  }

  catchError = (error: any): Observable<any> => {
    let message = error.error?.detail || 'Penyimpanan gagal.';
    this.notification.error(null, message);
    return of(null);
  }
}