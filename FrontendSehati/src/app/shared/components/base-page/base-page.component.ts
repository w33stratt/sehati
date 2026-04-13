import { Breakpoints, BreakpointObserver } from '@angular/cdk/layout';
import { Component, OnDestroy, OnInit, Signal } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { LayananTypeConfigs } from '@app/core/models/layanan.config';
import { User } from '@app/core/models/user';
import { AuthService } from '@app/core/services/auth.service';
import { TaskListService } from '@app/core/services/sehati/taskList.service';
import { SharedService } from '@app/core/services/shared.service';
import { Observable, Subject, filter, take, takeUntil } from 'rxjs';

@Component({
  selector: 'app-base-page',
  templateUrl: './base-page.component.html',
  styleUrls: ['./base-page.component.less']
})
export class BasePageComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  isMobile: boolean = false;
  
  submenuOpen = false; // Kontrol manual visibilitas popup
  
  SehatiRole = SehatiRole;

  isCollapsed: boolean = false;
  visible: boolean = false;

  user$: Observable<User>;  
  title$: Observable<string>;

  openMenu: Signal<{ [key: string]: boolean }>;
  layananCategory$: Observable<string>;
  taskTypeDict: { [key: number]: number } = {};
  taskDetailDict: { [key: string]: number } = {};
  totalTaskCount: number = 0;

  LayananType = LayananType;
  layananTypeConfigs = LayananTypeConfigs;

  constructor(
    private authService: AuthService,
    private sharedService: SharedService,
    private taskListService: TaskListService,
    private breakpointObserver: BreakpointObserver
  ) {
    this.breakpointObserver.observe([Breakpoints.Handset]).subscribe(result => {
      this.isMobile = result.matches;
    });
  }

  ngOnInit(): void {
    this.sharedService.setOpenMenu({
      admin: false,
      adminPortal: false,
      layanan: false,
    });

    this.openMenu = this.sharedService.getOpenMenu();
    this.layananCategory$ = this.sharedService.getLayananCategory();

    this.user$ = this.authService.getCurrentUser();
    this.title$ = this.sharedService.getTitle();

    let currentUrl = this.sharedService.getCurrentUrl();

    for (let config of this.layananTypeConfigs) {
      if (config.pattern.test(currentUrl)) {
        this.sharedService.updateOpenMenu(config.menu);
        if (config.category) {
          this.sharedService.setLayananCategory(config.category);
        }
        break;
      }
    }

    this.authService
      .isUserInRoles([SehatiRole.Company])
      .pipe(take(1), filter(isCompany => !isCompany))
      .subscribe(() => {
        this.setupTaskCountListener();
        this.sharedService.refreshTaskCount(0);
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  open(): void {
    this.visible = true;
  }

  close(): void {
    this.visible = false;
  }

  logout(): void {
    this.authService.logout(false);
  }

  setupTaskCountListener(): void {
    this.sharedService.getRefreshTaskCount()
      .pipe(takeUntil(this.destroyed$))
      .subscribe(() => {
        this.fetchTaskCount();
      });
  }

  fetchTaskCount(): void {
    this.taskListService
      .getAllTaskQuantityAsync()
      .subscribe(taskCount => {
        let taskTypeDict = {};
        let taskDetailDict = {};

        taskCount.forEach(task => {
          taskTypeDict[task.type] = task.count;
          task.details.forEach(detail => {
            taskDetailDict[detail.definition] = detail.count;
          });
        });

        this.taskTypeDict = taskTypeDict;
        this.taskDetailDict = taskDetailDict;
        this.totalTaskCount = taskCount.reduce((acc, curr) => acc + curr.count, 0);
        this.sharedService.setTaskCount(taskCount);
      });
  }

  onOpenChange(menu: string, isOpen: boolean) {
    this.sharedService.setOpenMenu({ ...this.openMenu, [menu]: isOpen });
  }
}
