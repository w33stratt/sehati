import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { Employee } from '@app/core/models/gen/employee';
import { LayananTaskStatus } from '@app/core/models/gen/layananTaskStatus';
import { SehatiOldFinishedProcess } from '@app/core/models/gen/sehatiOldFinishedProcess';
import { SehatiOldRunningProcess } from '@app/core/models/gen/sehatiOldRunningProcess';
import { TaskCountDto } from '@app/core/models/gen/taskCountDto';
import { Query } from '@app/core/models/query';
import { User } from '@app/core/models/user';
import { AuthService } from '@app/core/services/auth.service';
import { SehatiOldFinishedProcessService } from '@app/core/services/dwh/sehatiOldFinishedProcess.service';
import { SehatiOldRunningProcessService } from '@app/core/services/dwh/sehatiOldRunningProcess';
import { EmployeeService } from '@app/core/services/sehati/employee.service';
import { LayananTaskService } from '@app/core/services/sehati/layananTask.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { forkJoin, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-home-employee',
  templateUrl: './home-employee.component.html',
  styleUrl: './home-employee.component.less'
})
export class HomeEmployeeComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  user: User;
  employee: Employee;

  taskCount: TaskCountDto[];
  totalTaskCount: number = 0;

  sehatiOldRunningProcesses: SehatiOldRunningProcess[] = [];
  totalSehatiOldRunningProcesses: number = 0;
  sehatiOldFinishedProcesses: SehatiOldFinishedProcess[] = [];
  totalSehatiOldFinishedProcesses: number = 0;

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


  isLoadingEmployee: boolean = false;
  isLoadingTasks: boolean = false;
  isLoadingSehatiOldRunningProcesses: boolean = false;
  isLoadingSehatiOldFinishedProcesses: boolean = false;

  totalFinished: number = 0;
  totalInProgress: number = 0;
  totalRejected: number = 0;
  LayananTaskStatus = LayananTaskStatus;

  constructor(
    private layananTaskService: LayananTaskService,
    private sehatiOldRunningProcessService: SehatiOldRunningProcessService,
    private sehatiOldFinishedProcessService: SehatiOldFinishedProcessService,
    private route: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private sharedService: SharedService
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Beranda Pelayanan');
    this.authService.getCurrentUser()
      .pipe(takeUntil(this.destroyed$))
      .subscribe(user => {
        let employeeId = user.nip ?? user.nik;
        if (employeeId) {
          this.fetchEmployee(employeeId);
        }
        this.getTaskQuantity();
      });

    this.fetchTotalLayananTask();
    this.fetchSehatiOldRunningProcesses(this.querySehatiRunningProcess);
    this.fetchSehatiOldFinishedProcesses(this.querySehatiFinishedProcess);
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  fetchEmployee(employeeId: string): void {
    this.isLoadingEmployee = true;
    this.employeeService
      .getAsync(employeeId, { includes: ['satuanKerja'] })
      .pipe(takeUntil(this.destroyed$))
      .subscribe({
        next: employee => {
          this.employee = employee;
        },
        error: () => {
          // Handle error
        },
        complete: () => {
          this.isLoadingEmployee = false;
        }
      });
  }

  getTaskQuantity(): void {
    this.isLoadingTasks = true;
    this.sharedService.getTaskCount()
      .pipe(takeUntil(this.destroyed$))
      .subscribe({
        next: taskCount => {
          this.taskCount = taskCount;
          this.totalTaskCount = taskCount.reduce((acc, curr) => acc + curr.count, 0);
        },
        error: () => {
          // Handle error
        },
        complete: () => {
          this.isLoadingTasks = false;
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
      .subscribe(([totalSubmittedTasks, totalFinishedTasks, RejectedTasks]) => {
        this.totalFinished = totalFinishedTasks;
        this.totalInProgress = totalSubmittedTasks;
        this.totalRejected = RejectedTasks;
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
