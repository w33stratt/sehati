import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Query } from '@app/core/models/query';
import { EnvironmentService } from '@app/core/services/environment.service';
import { SharedService } from '@app/core/services/shared.service';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import {
  catchError,
  filter,
  forkJoin,
  mergeMap,
  Observable,
  of,
  Subject,
  takeUntil,
  tap,
} from 'rxjs';
import { LayananType } from '@app/core/models/gen/layananType';
import { ChecklistViewComponent } from '@app/modules/shared-layanan/components/checklist/checklist-view.component';
import { EblankoStatus } from '@app/core/models/gen/eblankoStatus';
import { EblankoDocumentType } from '@app/core/models/gen/eblankoDocumentType';
import { Eblanko } from '@app/core/models/gen/eblanko';
import { EblankoDocument } from '@app/core/models/gen/eblankoDocument';
import { EblankoService } from '@app/core/services/sehati/eblanko.service';
import { EblankoViewComponent } from './eblanko-view.component';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { ApprovalAction } from '@app/modules/shared-layanan/components/approve-task/approve-task-configuration';
import { ApproveTaskComponent } from '@app/modules/shared-layanan/components/approve-task/approve-task.component';
import { EblankoTask } from '@app/core/models/gen/eblankoTask';
import { AuthService } from '@app/core/services/auth.service';
import { EblankoCompanyType } from '@app/core/models/gen/eblankoCompanyType';

@Component({
  selector: 'app-eblanko-list',
  templateUrl: './eblanko-list.component.html',
  styleUrls: ['./eblanko-list.component.less'],
})
export class EblankoListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: Eblanko[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  defaultSort: string = '-id';
  isLoading: boolean;
  isFirstLoading: boolean = true;
  isSubmitting: boolean = false;

  SehatiRole = SehatiRole;
  EblankoStatus = EblankoStatus;
  EblankoDocumentType = EblankoDocumentType;
  LayananType = LayananType;

  documents: Partial<DocumentUploadConfiguration<EblankoDocumentType>>[] = [];

  documentMap: Map<number, Map<EblankoDocumentType, EblankoDocument>> = new Map();

  serviceSehatiUrl: string;

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
  getAllNoteFn = this.eblankoService.getAllNotesAsync.bind(this.eblankoService);
  createNoteFn = this.eblankoService.createNoteAsync.bind(this.eblankoService);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eblankoService: EblankoService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private environmentService: EnvironmentService,
    private authService: AuthService,
    
  ) { }

  ngOnInit() {
    this.sharedService.setTitle('E-Blanko');
    this.setQueryParamsListener();
    this.serviceSehatiUrl = this.environmentService.getServiceSehatiUrl();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroyed$))
      .subscribe((params) => {
        let { page, perPage, keywords, sort, queryType, ...rest } = params;

        this.query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          keywords: keywords,
          queryType: queryType || this.query.queryType,
          ...rest,
        };

        this.fetch(this.query);
      });
  }

  fetch(query: Query): void {
    this.isLoading = true;
    let data$ = this.eblankoService.getAllAsync(query);
    let total$ = this.eblankoService.countAsync(query);

    forkJoin([data$, total$]).subscribe(([data, total]) => {
      this.entities = data;
      this.totalEntities = total;
      this.isLoading = false;
      this.setDocumentMap(data);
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

    let queryParams = {
      page: this.query.page,
      perPage: this.query.perPage,
      sort: this.query.sort,
    };
    this.router.navigate([], {
      queryParams: queryParams,
      queryParamsHandling: 'merge',
    });
  }

  onFilterChange(filter: any): void {
    this.router.navigate([], {
      queryParams: filter,
      queryParamsHandling: 'merge',
    });
  }

  submit(entity: Eblanko): void {
    this.isSubmitting = true;
    this.eblankoService.submitAsync(entity.id).subscribe({
      next: (res) => {
        this.notification.success(null, 'Pengajuan permohonan berhasil.');
        this.fetch(this.query);
        this.isSubmitting = false;
      },
      error: (error) => {
        let message = error.error?.detail || 'Pengajuan permohonan gagal.';
        this.notification.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  confirmSend(entity: Eblanko): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Pengiriman',
      nzContent: `Apakah anda yakin ingin mengirim permohonan ini?`,
      nzOkText: 'OK',
      nzOkDanger: false,
      nzCancelText: 'Batal',
      nzOnOk: () => this.submit(entity),
    });
  }

  view(entity: Eblanko): void {
    let modal = this.modalService.create<EblankoViewComponent>({
      nzTitle: 'Lihat E-Blanko',
      nzContent: EblankoViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '80%',
      nzFooter: null,
    });

    const instance = modal.getContentComponent();
    instance.permitId = entity.id;
    instance.permit = entity;
  }

  openNoteSidebar(entityId: any): void {
    this.selectedEntityId = entityId;
    this.isSidebarVisible = true;
  }

  closeNoteSidebar(): void {
    this.isSidebarVisible = false;
  }

  downloadFile(document: EblankoDocument): void {
    if (!document) return;

    let urlParts = document.upload.url.split('/');
    this.eblankoService.downloadAsync(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, document.upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  setDocumentMap(entities: Eblanko[]): void {
    let documentTypes = [
      EblankoDocumentType.Invoice,
      EblankoDocumentType.Receipt,
    ];

    entities.forEach((entity) => {
      let map = new Map<EblankoDocumentType, EblankoDocument>();
      let documents = entity.documents;
      documentTypes.forEach((type) => {
        let document = documents
          .filter((e) => e.type === type)
          .sort((a, b) => b.id - a.id)[0];
        document && map.set(type, document);
      });

      this.documentMap.set(entity.id, map);
    });
  }

  catchError = (error: any): Observable<any> => {
    let message = error.error?.detail || 'Penyimpanan gagal.';
    this.notification.error(null, message);
    return of(null);
  };

  showChecklistModal(entity: Eblanko): void {
    let modal = this.modalService.create({
      nzTitle: 'Lihat Checklist',
      nzContent: ChecklistViewComponent,
      nzViewContainerRef: this.viewContainerRef,
    });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.layananType = LayananType.Rso;
    // instance.getAllFn = this.rsoService.getAllChecklistsAsync.bind(
    //   this.rsoService
    // );
  }

  showProgressTrackerStatusModal(entity: Eblanko): void {
    let layananType = LayananType.Eblanko;
    let configs = getLayananTransactionTimelineConfigs(layananType);
    let statuses = configs.flatMap(config => config.statuses).concat([777, 888, 999]);

    this.eblankoService
      .getLastTransactionAsync(entity.id, { st: statuses })
      .subscribe(transaction => {
        let modal = this.modalService.create<TransactionTimelineComponent>({
          nzTitle: 'Status',
          nzContent: TransactionTimelineComponent,
          nzViewContainerRef: this.viewContainerRef,
          nzFooter: null,
          nzWidth: '30%',
          nzStyle: { top: '20px' }
        });
    
        let instance = modal.getContentComponent();        
        instance.layananType = layananType;
        instance.lastTransaction = transaction;
      });
  }

  showRejectModal(entity: Eblanko): void {

    let title: string;
    let approveFn$: (id: number, model: ApproveTaskDto) => Observable<any>;
    let approvalAction: number = ApprovalAction.None;
    let approvalTask: ApproveTaskDto;

    approvalAction = ApprovalAction.Reject;

    const isTreasurer$ = this.authService.isUserInRoles([SehatiRole.EblankoTreasurer]);
    isTreasurer$.subscribe((isTreasurer) => {
      title = isTreasurer ? 'Form Verifikasi Bendahara' : 'Form Verifikasi Operator';

      if (isTreasurer) {
        approveFn$ = (id, model) => this.eblankoService.approveTreasurerAsync(id, model);
      } else {
        approveFn$ = (id, model) => this.eblankoService.approveOperatorAsync(id, model);
      }
    });
  
    let modal = this.modalService.create<ApproveTaskComponent>({
          nzTitle: `${title}`,
          nzContent: ApproveTaskComponent,
          nzViewContainerRef: this.viewContainerRef,
          nzFooter: null,
    });
    
    let instance = modal.getContentComponent();
    instance.taskId = entity.taskId;
    instance.approvalAction = approvalAction;
    instance.isRejectOnly = true;
    instance.approvalSave.pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        tap((model) => approvalTask = model),
        filter((model) => model !== null),
        mergeMap((model) =>
          approveFn$(entity.id, model).pipe(
            catchError(err => {
              instance.isSubmitting = false;
              return this.catchError(err);
            })
          )
        ),
        filter((res) => res !== null)
    )
    .subscribe({
        next: (res) => {
              let message = "Permohonan telah berhasil dibatalkan";
              this.notification.success(null, message);
              this.fetch(this.query);
              this.sharedService.refreshTaskCount();
              modal.close();
        },
        error: (error) => {
              let message = error.error?.detail || 'Penyimpanan gagal.';
              this.notification.error(null, message);
        },
    });

  }

  renderCompanyName(entity: Eblanko): string {
    if(!entity) return '';

    if(entity.companyType === EblankoCompanyType.User) return entity.company?.name;

    return entity.businessSubject;
  }
}
