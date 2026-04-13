import { Component, OnDestroy, OnInit, HostListener } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { SehatiUser } from "@app/core/models/gen/sehatiUser";
import { UserDto } from "@app/core/models/gen/userDto";
import { Query } from "@app/core/models/query";
import { SehatiUserService } from "@app/core/services/sehati/sehatiUser.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import {Subject, forkJoin, takeUntil, debounceTime} from "rxjs";
import {UserListFilter} from "@app/modules/admin/components/user/user-list-filter.component";

@Component({
  selector: 'app-user-list',
  styleUrls: ['./user-list.component.less'],
  templateUrl: './user-list.component.html'
})
export class UserListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  scrollY : string;

  roleClaimType: string = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';
  SehatiRole = SehatiRole;

  totalEntities: number;
  isSubmitting: boolean = false;

  users: UserDto[] = [];

  query: Query = {
    page: 1,
    perPage: 20,
    keywords: null,
    sort: 'userName',
  }

  defaultSort: string = 'userName';
  isLoading: boolean;
  isFirstLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: SehatiUserService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private sharedService: SharedService,
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Pengguna');

    this.setQueryParamsListener();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  fetch(query: Query): void {
    this.isLoading = true;
    let data$ = this.userService.getAllAsync(query);
    let total$ = this.userService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.users = data;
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

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroyed$))
      .subscribe(params => {
        let { page, perPage, sort, ...rest } = params;

        this.query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          ...rest,
        };

        this.fetch(this.query);
      });
  }

  onFilterChange(filter: UserListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  confirmToggle(user: SehatiUser): void {
    let isEnabled = user.isActive ? false : true

    this.modalService.confirm({
      nzTitle: `Konfirmasi ${isEnabled ? 'Aktivasi' : 'Non-aktivasi'}`,
      nzContent: `Apakah anda yakin ingin ${isEnabled ? 'mengaktifkan ' : 'menon-aktifkan ' } ${user.userName}?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => isEnabled ? this.enable(user) : this.disable(user)
    })
  }

  enable(user: SehatiUser): void {
    this.userService
      .enableUserAsync(user.id)
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Pengaktifan berhasil.');
          this.fetch(this.query);
        },
        error: (error) => {
          let message = error.error?.detail || 'Pengaktifan gagal.';
          this.notification.error(null, message);
        }
      });
  }

  disable(user: SehatiUser): void {
    this.userService
      .disableUserAsync(user.id)
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Penonaktifan berhasil.');
          this.fetch(this.query);
        },
        error: (error) => {
          let message = error.error?.detail || 'Penonaktifan gagal.';
          this.notification.error(null, message);
        }
      })
  }
}
