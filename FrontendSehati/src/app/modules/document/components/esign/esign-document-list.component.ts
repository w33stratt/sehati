import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { EsignDocument } from '@app/core/models/gen/esignDocument';
import { SignDocumentDto } from '@app/core/models/gen/signDocumentDto';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { EsignDocumentService } from '@app/core/services/sehati/esignDocument.service';
import { SharedService } from '@app/core/services/shared.service';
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
  take,
  takeUntil,
  tap,
} from 'rxjs';
import { EsignPassphraseComponent } from '../esign-passphrase/esign-passphrase.component';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { User } from '@app/core/models/user';
import { AuthService } from '@app/core/services/auth.service';
import { AuthHelper } from '@app/core/helpers/auth';

@Component({
  selector: 'app-esign-document-list',
  templateUrl: './esign-document-list.component.html',
  styleUrls: ['./esign-document-list.component.less'],
})
export class EsignDocumentListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  user: User;
  documents: EsignDocument[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 20,
    sort: '-id',
  };

  defaultSort: string = '-id';
  isLoading: boolean;
  isFirstLoading: boolean = true;
  isAdmin: boolean = false;

  SehatiRole = SehatiRole;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private viewContainerRef: ViewContainerRef,
    private modalService: NzModalService,
    private notification: NzNotificationService,
    private sharedService: SharedService,
    private authService: AuthService,
    private esignDocumentService: EsignDocumentService,
  ) {}

  ngOnInit(): void {
    this.sharedService.setTitle('Dokumen TTE');
    this.authService
      .getCurrentUser()
      .pipe(take(1))
      .subscribe((user) => {
        this.user = user;
        this.isAdmin = AuthHelper.isInRoles(user, [SehatiRole.Administrator]);
      });

    this.setQueryParamsListener();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setQueryParamsListener(): void {
    this.route.queryParams.pipe(takeUntil(this.destroyed$)).subscribe((params) => {
      let { page, perPage, keywords, sort, ...rest } = params;

      this.query = {
        page: parseInt(page) || this.query.page,
        perPage: parseInt(perPage) || this.query.perPage,
        sort: sort || this.query.sort,
        keywords: keywords,
        ...rest,
      };

      this.fetch(this.query);
    });
  }

  fetch(query: Query): void {
    this.isLoading = true;
    let data$ = this.esignDocumentService.getAllAsync(query);
    let total$ = this.esignDocumentService.countAsync(query);

    forkJoin([data$, total$]).subscribe(([data, total]) => {
      this.documents = data;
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
    this.router.navigate([], { queryParams: queryParams, queryParamsHandling: 'merge' });
  }

  onFilterChange(filter: any): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  confirmDelete(document: EsignDocument): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus ${document.name}?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(document.id),
    });
  }

  delete(id: number) {
    this.esignDocumentService.deleteAsync(id).subscribe((result) => {
      if (result === id) {
        this.notification.success(null, 'Penghapusan berhasil.');
        this.fetch(this.query);
      }
    });
  }

  showSignModal(entity: EsignDocument): void {
    let modal = this.modalService.create<EsignPassphraseComponent>({
      nzTitle: `Form Tanda Tangan Elektronik`,
      nzContent: EsignPassphraseComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let signDocumentDto: SignDocumentDto;
    let instance = modal.getContentComponent();
    instance.id = entity.id;
    instance.sign
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        tap((model) => (signDocumentDto = model)),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.esignDocumentService.signAsync(model).pipe(
            catchError((err) => {
              instance.isSubmitting = false;
              return this.catchError(err);
            }),
          ),
        ),
        filter((res) => res !== null),
      )
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Dokumen berhasil ditandatangani.');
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

  downloadFile(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.esignDocumentService.downloadAsync(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  catchError = (error: any): Observable<any> => {
    let message = error.error?.detail || 'Penyimpanan gagal.';
    this.notification.error(null, message);
    return of(null);
  };
}
