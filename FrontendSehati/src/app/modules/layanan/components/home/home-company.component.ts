import { Component, OnDestroy, OnInit } from '@angular/core';
import { getNzSortString } from '@app/core/helpers/sort';
import { Company } from '@app/core/models/gen/company';
import { LayananTaskStatus } from '@app/core/models/gen/layananTaskStatus';
import { SehatiOldFinishedProcess } from '@app/core/models/gen/sehatiOldFinishedProcess';
import { SehatiOldRunningProcess } from '@app/core/models/gen/sehatiOldRunningProcess';
import { Query } from '@app/core/models/query';
import { AuthService } from '@app/core/services/auth.service';
import { SehatiOldFinishedProcessService } from '@app/core/services/dwh/sehatiOldFinishedProcess.service';
import { SehatiOldRunningProcessService } from '@app/core/services/dwh/sehatiOldRunningProcess';
import { CompanyService } from '@app/core/services/sehati/company.service';
import { LayananTaskService } from '@app/core/services/sehati/layananTask.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { forkJoin, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-home-company',
  templateUrl: './home-company.component.html',
  styleUrl: './home-company.component.less'
})
export class HomeCompanyComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  company: Company;
  companyNib: string;
  isLoadingCompany: boolean = false;
  isLoadingTasks: boolean = false;
  isLoadingSehatiOldRunningProcesses: boolean = false;
  isLoadingSehatiOldFinishedProcesses: boolean = false;

  totalFinished: number = 0;
  totalInProgress: number = 0;
  totalRejected: number = 0;

  sehatiOldRunningProcesses: SehatiOldRunningProcess[] = [];
  totalSehatiOldRunningProcesses: number = 0;
  sehatiOldFinishedProcesses: SehatiOldFinishedProcess[] = [];
  totalSehatiOldFinishedProcesses: number = 0;

  LayananTaskStatus = LayananTaskStatus;
  selectedTabIndex: number = 1;

  querySehatiRunningProcess: Query = {
    page: 1,
    perPage: 10,
    sort: 'id'
  }

  querySehatiFinishedProcess: Query = {
    page: 1,
    perPage: 10,
    sort: 'id'
  }

  defaultSort: string = 'id';

  constructor(
    private authService: AuthService,
    private companyService: CompanyService,
    private sehatiOldRunningProcessService: SehatiOldRunningProcessService,
    private sehatiOldFinishedProcessService: SehatiOldFinishedProcessService,
    private layananTaskService: LayananTaskService,
    private sharedService: SharedService
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Beranda Pelayanan');
    this.authService.getCurrentUser()
      .pipe(takeUntil(this.destroyed$))
      .subscribe(user => {
        this.companyNib = user.nib;
        this.fetchCompany(this.companyNib);
      });

    this.querySehatiRunningProcess.nib = this.companyNib;
    this.querySehatiFinishedProcess.nib = this.companyNib;

    this.fetchTotalLayananTask();
    this.fetchSehatiOldRunningProcesses(this.querySehatiRunningProcess);
    this.fetchSehatiOldFinishedProcesses(this.querySehatiFinishedProcess);
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  fetchCompany(id: string): void {
    this.isLoadingCompany = true;
    this.companyService
      .getAsync(id)
      .pipe(takeUntil(this.destroyed$))
      .subscribe({
        next: company => {
          this.company = company;
        },
        error: () => {
          // Handle error if needed
        },
        complete: () => {
          this.isLoadingCompany = false;
        }
      });
  }

  fetchTotalLayananTask(): void {
    this.isLoadingTasks = true;

    let submittedTask$ = this.layananTaskService.countAsync({ status: LayananTaskStatus.Submitted });
    let finishedTask$ = this.layananTaskService.countAsync({ status: LayananTaskStatus.Finished });
    let rejectedTask$ = this.layananTaskService.countAsync({ status: LayananTaskStatus.Rejected });

    forkJoin([submittedTask$, finishedTask$, rejectedTask$])
      .pipe(takeUntil(this.destroyed$))
      .subscribe(([totalSubmittedTasks, totalFinishedTasks, rejectedTask]) => {
        this.totalFinished = totalFinishedTasks;
        this.totalInProgress = totalSubmittedTasks;
        this.totalRejected = rejectedTask;
        this.isLoadingTasks = false;
      })
  }

  onQueryParamsChangeSehatiOldRunningProcess(params: NzTableQueryParams): void { 

    this.querySehatiRunningProcess.page = params.pageIndex;
    this.querySehatiRunningProcess.perPage = params.pageSize;
    this.querySehatiRunningProcess.sort = getNzSortString(params) || this.defaultSort;   
    
    this.fetchSehatiOldRunningProcesses(this.querySehatiRunningProcess);
  }

  fetchSehatiOldRunningProcesses(query: Query): void {
    this.isLoadingSehatiOldRunningProcesses = true;

    let data$ = this.sehatiOldRunningProcessService.getAllAsync(query);
    let total$ = this.sehatiOldRunningProcessService.countAsync(query);

    forkJoin([data$, total$])
      .pipe(takeUntil(this.destroyed$))
      .subscribe(([data, total]) => {
        this.sehatiOldRunningProcesses = data;
        this.totalSehatiOldRunningProcesses = total;
        this.isLoadingSehatiOldRunningProcesses = false;
      });
  }

  onQueryParamsChangeSehatiOldFinishedProcess(params: NzTableQueryParams): void { 

    this.querySehatiFinishedProcess.page = params.pageIndex;
    this.querySehatiFinishedProcess.perPage = params.pageSize;
    this.querySehatiFinishedProcess.sort = getNzSortString(params) || this.defaultSort;   
    
    this.fetchSehatiOldFinishedProcesses(this.querySehatiFinishedProcess);
  }

  fetchSehatiOldFinishedProcesses(query: Query): void {
    this.isLoadingSehatiOldFinishedProcesses = true;

    let data$ = this.sehatiOldFinishedProcessService.getAllAsync(query);
    let total$ = this.sehatiOldFinishedProcessService.countAsync(query);

    forkJoin([data$, total$])
      .pipe(takeUntil(this.destroyed$))
      .subscribe(([data, total]) => {
        this.sehatiOldFinishedProcesses = data;
        this.totalSehatiOldFinishedProcesses = total;
        this.isLoadingSehatiOldFinishedProcesses = false;
      });
  }
}
