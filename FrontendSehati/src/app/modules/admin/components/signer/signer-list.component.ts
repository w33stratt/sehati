import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { Signer } from '@app/core/models/gen/signer';
import { Query } from "@app/core/models/query";
import { SignerService } from '@app/core/services/sehati/signer.service';
import { SharedService } from "@app/core/services/shared.service";
import { SignerListFilter } from "@app/modules/admin/components/signer/signer-list-filter.component";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, forkJoin, takeUntil } from "rxjs";

@Component({
  selector: 'app-signer-list',
  templateUrl: './signer-list.component.html',
  styleUrl: './signer-list.component.less'
})
export class SignerListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  signers: Signer[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 20,
    sort: 'nik',
  }

  defaultSort: string = 'nik';
  isLoading: boolean;
  isFirstLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private signerService: SignerService,
    private sharedService: SharedService,
    private notificationService: NzNotificationService,
    private modalService: NzModalService,
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Penandatangan');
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
    let data$ = this.signerService.getAllAsync(query);
    let total$ = this.signerService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.signers = data;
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

  onFilterChange(filter: SignerListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  confirmDelete(signer: Signer): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus ${signer.name}?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(signer.id)
    })
  }

  delete(id: number) {
    this.signerService
      .deleteAsync(id)
      .subscribe((result) => {
        if (result === id) {
          this.notificationService.success(null, 'Penghapusan berhasil.');
          this.fetch(this.query);
        }
      });
  }  
}
