import { Component, OnInit, Directive, ElementRef, Input, OnDestroy } from '@angular/core';
import { AuthService } from '@app/core/services/auth.service';
import { OAuthService } from 'angular-oauth2-oidc';
import { PopoverController } from "@ionic/angular";
import { User } from '@app/core/models/user';
import { Employee } from '@app/core/models/gen/employee';
import { Observable, Subject, takeUntil } from 'rxjs';
import { TaskCountDto } from '@app/core/models/gen/taskCountDto';
import { EmployeeService } from '@app/core/services/sehati/employee.service';
import { SharedService } from '@app/core/services/shared.service';
import { Params, Router } from '@angular/router';
import { TaskListService } from '@app/core/services/sehati/taskList.service';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.page.html',
  styleUrls: ['./tasks.page.scss'],
})

export class TasksPage implements OnInit, OnDestroy {

  destroyed$: Subject<void> = new Subject();

  user: User;
  employee: Employee;

  taskCount: TaskCountDto[];
  totalTaskCount: number = 0;

  user$: Observable<User>
  test$: Observable<Params>;
  sehatiAccessToken$: Observable<string>;
  djplAccessToken: string;
  taskTypeDict: { [key: number]: number } = {};
  taskDetailDict: { [key: string]: number } = {};

  // layananTypeConfigs = LayananTypeConfigs;
  layananTypesTaskCount: any[] = []; 
  
  listTask = [
    {
      key: "berita-acara-pembangunan-tersus",
      value: "Berita Acara Pembangunan Tersus"
    },
    {
      key: "berita-acara-pengembangan-tersus",
      value: "Berita Acara Pengembangan Tersus"
    },
    {
      key: "berita-acara-pengoperasian-tersus",
      value: "Berita Acara Pengoperasian Tersus"
    },
    {
      key: "berita-acara-penyesuaian-tersus",
      value: "Berita Acara Penyesuaian Tersus"
    },
    {
      key: "berita-acara-perpanjangan-pembangunan-tersus",
      value: "Berita Acara Perpanjangan Pembangunan Tersus"
    },
    {
      key: "berita-acara-perpanjangan-pengembangan-tersus",
      value: "Berita Acara Perpanjangan Pengembangan Tersus"
    },
    {
      key: "berita-acara-perpanjangan-pengoperasian-tersus",
      value: "Berita Acara Perpanjangan Pengoperasian Tersus"
    },
    {
      key: "pembangunan-tersus",
      value: "Pembangunan Tersus"
    },
    {
      key: "pengembangan-tersus",
      value: "Pengembangan Tersus"
    },
    {
      key: "pengoperasian-tersus",
      value: "Pengoperasian Tersus"
    },
    {
      key: "penyesuaian-tersus",
      value: "Penyesuaian Tersus"
    },
    {
      key: "perpanjangan-pembangunan-tersus",
      value: "Perpanjangan Pembangunan Tersus"
    },
    {
      key: "perpanjangan-pengembangan-tersus",
      value: "Perpanjangan Pengembangan Tersus"
    },
    {
      key: "perpanjangan-pengoperasian-tersus",
      value: "Perpanjangan Pengoperasian Tersus"
    },
    {
      key: "berita-acara-pembangunan-tuks",
      value: "Berita Acara Pembangunan Tuks"
    },
    {
      key: "pembangunan-tuks",
      value: "Pembangunan Tuks"
    },
    {
      key: "berita-acara-pengoperasian-tuks",
      value: "Berita Acara Pengoperasian Tuks"
    },
    {
      key: "pengoperasian-tuks",
      value: "Pengoperasian Tuks"
    },
    {
      key: "berita-acara-pengembangan-tuks",
      value: "Berita Acara Pengembangan Tuks"
    },
    {
      key: "pengembangan-tuks",
      value: "Pengembangan Tuks"
    },
    {
      key: "berita-acara-perpanjangan-pengoperasian-tuks",
      value: "Berita Acara Perpanjangan Pengoperasian Tuks"
    },
    {
      key: "berita-acara-perpanjangan-pengembangan-tuks",
      value: "Berita Acara Perpanjangan Pengembangan Tuks"
    },
    {
      key: "perpanjangan-pengembangan-tuks",
      value: "Perpanjangan Pengembangan Tuks"
    },
    {
      key: "berita-acara-penyesuaian-tuks",
      value: "Berita Acara Penyesuaian Tuks"
    },
    {
      key: "penyesuaian-tuks",
      value: "Penyesuaian Tuks"
    },
    {
      key: "tuks-temporary",
      value: "Tuks Sementara"
    },
    {
      key: "perpanjangan-pengoperasian-tuks",
      value: "Perpanjangan Pengoperasian Tuks"
    },
    {
      key: "berita-acara-perpanjangan-pembangunan-tuks",
      value: "Berita Acara Perpanjangan Pembangunan Tuks"
    },
    {
      key: "perpanjangan-pembangunan-tuks",
      value: "Perpanjangan Pembangunan Tuks"
    },
    {
      key: "siukak",
      value: "SIUKAK"
    },
    {
      key: "pemanfaatan-garis-pantai",
      value: "Pemanfaatan Garis Pantai"
    },
    {
      key: "rso",
      value: "RSO (Recognized Security Organization)"
    },
    {
      key: "sertifikat-standar-salvage-pba",
      value: "Sertifikat Standar Salvage PBA"
    },
    {
      key: "izin-membangun-bangunan-instalasi-di-perairan",
      value:"Izin Membangun Bangunan Instalasi di Perairan"
    },
    {
      key: "izin-kegiatan-kerja-keruk-dan-reklamasi",
      value: "Izin kegiatan kerja keruk dan reklamasi"
    },
    {
      key: "sertifikat-perpanjangan-kerja-reklamasi",
      value: "Sertifikat perpanjangan kerja dan reklamasi"
    },
    {
      key: "sertifikat-perpanjangan-kerja-keruk",
      value: "Sertifikat perpanjangan kerja keruk"
    },
    {
      key: "sertifikat-perpanjangan-kerja-keruk-dan-reklamasi",
      value: "Sertifikat perpanjangan kerja keruk dan reklamasi"
    },
    {
      key: "kerja-keruk",
      value: "Izin Kegiatan Kerja Keruk"
    },
    {
      key: "kerja-reklamasi",
      value: "Izin Kegiatan Kerja Reklamasi"
    },
    {
      key: "sutt",
      value: "Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan diatas Perairan"
    },
    {
      key: "pemanfaatan-instalasi-perairan",
      value: "Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan atau Instalasi"
    },
    {
      key: "pembongkaran-instalasi-perairan",
      value: "Izin Membongkar Bangunan dan atau Instalasi"
    },
  ]
  selectedTask: string;

  constructor(
    private router: Router,
    private authService: AuthService,
    private oauthService: OAuthService,
    private employeeService: EmployeeService,
    private sharedService: SharedService,
    private taskListService: TaskListService,
  ) { }

  ngOnInit() { 
    this.user$ = this.authService.getCurrentUser();
    this.test$ = this.authService.test$;
    this.sehatiAccessToken$ = this.authService.getAccessToken();
    this.djplAccessToken = this.oauthService.getAccessToken();
    
    if (this.user$) {
      this.router.navigate(['']);
    }

    this.sharedService.setTitle('Beranda');
    this.authService.getCurrentUser()
      .pipe(takeUntil(this.destroyed$))
      .subscribe(user => {
        let employeeId = user.nip ?? user.nik;        
        this.fetchEmployee(employeeId);
        this.setupTaskCountListener();
        this.sharedService.refreshTaskCount(0);
        this.getTaskQuantity();
      });
  }

  fetchEmployee(employeeId: string): void {
    this.employeeService
      .getAsync(employeeId, { includes: ['satuanKerja'] })
      .subscribe(employee => {
        this.employee = employee;
      });
  }

  handleChange(ev) {
    this.selectedTask = ev.detail.value;
  }

  getTaskQuantity(): void {
    this.sharedService.getTaskCount()
      .pipe(takeUntil(this.destroyed$))
      .subscribe(taskCount => {
        this.taskCount = taskCount;
        this.totalTaskCount = taskCount.reduce((acc, curr) => acc + curr.count, 0);
      });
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
        this.sharedService.setTaskCount(taskCount);
      });
  }
  
  logout() {
    this.authService.logout();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

}
