import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Query } from '@app/core/models/query';
import { EnvironmentService } from '@app/core/services/environment.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { forkJoin, Subject, takeUntil } from 'rxjs';
import { PassengerVesselVoyage } from '@app/core/models/gen/passengerVesselVoyage';
import { PassengerVesselVoyageService } from '@app/core/services/sehati/passengerVesselVoyage.service';
import { PassengerVesselVoyageImport } from '../../helpers/passenger-vessel-voyage-import';
import { PassengerVesselVoyageViewComponent } from './passenger-vessel-voyage-view.component';

@Component({
  selector: 'app-passenger-vessel-voyage-list',
  templateUrl: './passenger-vessel-voyage-list.component.html',
  styleUrls: ['./passenger-vessel-voyage-list.component.less'],
})
export class PassengerVesselVoyageListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: PassengerVesselVoyage[] = [];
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
  isImportting: boolean = false;

  SehatiRole = SehatiRole;

  @ViewChild('importFileInput') importFileInput: ElementRef;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private passengerVesselVoyageService: PassengerVesselVoyageService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private environmentService: EnvironmentService,
  ) {}

  ngOnInit() {
    this.sharedService.setTitle('Jadwal Keberangkatan Kapal');
    this.setQueryParamsListener();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setQueryParamsListener(): void {
    this.route.queryParams.pipe(takeUntil(this.destroyed$)).subscribe((params) => {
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
    let data$ = this.passengerVesselVoyageService.getAllAsync(query);
    let total$ = this.passengerVesselVoyageService.countAsync(query);

    forkJoin([data$, total$]).subscribe(([data, total]) => {
      this.entities = data;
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

  importFromExcel(): void {
    this.importFileInput.nativeElement.click();
  }

  async onImportFileSelected(event: any) {
    const input = event.target as HTMLInputElement;

    let file: File = input.files[0];
    const dataImport = new PassengerVesselVoyageImport(file);
    let results: PassengerVesselVoyage[] = [];
    try {
      results = await dataImport.import();
    } catch (e) {
      this.notification.error(null, e.message);
      input.value = '';
      return;
    }

    this.isImportting = true;
    if (results.length > 0) {
      this.passengerVesselVoyageService.import(results).subscribe({
        next: (result) => {
          this.isImportting = false;
          input.value = '';

          this.notification.success(null, `Import [${result.rowsAffected}] data berhasil.`);

          this.setQueryParamsListener();
          return;
        },
        error: (error) => {
          this.isImportting = false;
          input.value = '';

          let message = error.error?.detail || 'Import gagal.';
          this.notification.error(null, message);
        },
      });
    }
  }

  downloadExcel() {
    let fileUrl = 'Jadwal_Pelayaran_Kapal.xlsx';

    const link = document.createElement('a');
    link.href = 'assets/excel/' + fileUrl;
    link.download = fileUrl;
    link.click();
  }

  view(entity: PassengerVesselVoyage): void {
    let modal = this.modalService.create<PassengerVesselVoyageViewComponent>({
      nzTitle: 'Lihat Jadwal Keberangkatan',
      nzContent: PassengerVesselVoyageViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
      nzFooter: null,
    });

    const instance = modal.getContentComponent();
    instance.permitId = entity.id;
  }
}
