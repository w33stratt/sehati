import { Component, OnDestroy, OnInit, ViewContainerRef } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { PemindahanTuks } from "@app/core/models/gen/pemindahanTuks";
import { Query } from "@app/core/models/query";
import { PemindahanTuksService } from "@app/core/services/sehati/pemindahanTuks.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, debounceTime, forkJoin, takeUntil } from "rxjs";
import { PemindahanTuksFormComponent } from "./pemindahan-tuks-form.component";

@Component({
  selector: 'app-pemindahan-tuks-list',
  styleUrls: ['./pemindahan-tuks-list.component.less'],
  templateUrl: './pemindahan-tuks-list.component.html'
})
export class PemindahanTuksListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  totalEntities: number;
  isSubmitting: boolean = false;

  pemindahanTukses: PemindahanTuks[] = [];

  query: Query = {
    page: 1,
    perPage: 50,
    keywords: null,
    sort: '-id',
    queryType: 'list'
  }

  defaultSort: string = '-id';
  isLoading: boolean;
  isFirstLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pemindahanTuksService: PemindahanTuksService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private sharedService: SharedService,
    private viewContainerRef: ViewContainerRef
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Pemindahan Terminal Untuk Kepentingan Sendiri');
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
        let { page, perPage, keywords, sort, queryType, ...rest } = params;

        this.query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          keywords: keywords,
          queryType: queryType || this.query.queryType,
          ...rest
        };

        this.fetch(this.query);
      });
  }

  fetch(query: Query): void {
    this.isLoading = true;
    let data$ = this.pemindahanTuksService.getAllAsync(query);
    let total$ = this.pemindahanTuksService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.pemindahanTukses = data;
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

  confirmGenerate(pemindahanTuks: PemindahanTuks): void {
    this.modalService.confirm({
      nzTitle: `Buat Token Baru`,
      nzContent: `Token baru akan dibuat. Harap disimpan.`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.generate(pemindahanTuks)
    });
  }

  generate(pemindahanTuks: PemindahanTuks): void {
    this.pemindahanTuksService
      .generateAsync(pemindahanTuks.id)
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Token berhasil dibuat.');
          this.fetch(this.query);
        },
        error: (errorResponse) => {
          let message = errorResponse.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        }
      });
  }

  confirmDelete(pemindahanTuks: PemindahanTuks): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus pemindahan terminal untuk kepentingan sendiri ini?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(pemindahanTuks)
    });
  }

  delete(pemindahanTuks: PemindahanTuks): void {
    this.pemindahanTuksService
      .deleteAsync(pemindahanTuks.id)
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Penghapusan berhasil.');
          this.fetch(this.query);
        },
        error: (error) => {
          let message = error.error?.detail || 'Penghapusan gagal.';
          this.notification.error(null, message);
        }
      });
  }

  showPemindahanTuksFormModal(): void {
    let modal = this.modalService.create<PemindahanTuksFormComponent>({
      nzTitle: 'Form Pemindahan Terminal Untuk Kepentingan Sendiri',
      nzWidth: 800,
      nzContent: PemindahanTuksFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });  

    let instance = modal.getContentComponent();
    instance.updatePemindahanTuks
      .pipe(takeUntil(this.destroyed$))
      .subscribe(() => {
        this.fetch(this.query);
        modal.close();
      });
  }
}