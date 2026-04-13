import { Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { BehaviorSubject, Observable, Subject, ReplaySubject } from 'rxjs';
import { filter } from 'rxjs/operators';
import { EnvironmentService } from './environment.service';
import { TaskCountDto } from '../models/gen/taskCountDto';

declare const gtag: Function;

@Injectable()
export class SharedService {
  private previousUrl: string;
  private currentUrl: string;

  private refreshEntities$: Subject<void> = new Subject();
  private refreshTaskCount$: Subject<void> = new Subject();
  private title$: BehaviorSubject<string> = new BehaviorSubject('');
  private withBackButton$: BehaviorSubject<boolean> = new BehaviorSubject(false);

  private djplResponse$: BehaviorSubject<object> = new BehaviorSubject({});
  private djplFile$: BehaviorSubject<any> = new BehaviorSubject(null);
  private taskCount$: ReplaySubject<TaskCountDto[]> = new ReplaySubject(1);

  private openMenu: { [key: string]: boolean } = {
    permohonan: false,
    pembangunanTersusTuks: false,
    report: false,
    admin: false,
  };

  constructor(
    private router: Router,
    private title: Title,
    private environmentService: EnvironmentService,
  ) {
    this.currentUrl = this.router.url;

    router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.previousUrl = this.currentUrl;
        this.currentUrl = event.url;

        this.disableWithBackButton();
        // gtag('event', 'page_view', {
        //   page_path: event.urlAfterRedirects
        // })
      });

  }

  public getCurrentUrl(): string {
    return this.currentUrl;
  }

  public getPreviousUrl(): string {
    return this.previousUrl;
  }

  public getRefreshEntities(): Observable<void> {
    return this.refreshEntities$.asObservable();
  }

  public refreshEntities(): void {
    this.refreshEntities$.next();
  }

  public getOpenMenu(): { [key: string]: boolean } {
    return this.openMenu;
  }

  public setOpenMenu(openMenu: { [key: string]: boolean }): void {
    this.openMenu = openMenu;
  }

  public getTitle(): Observable<string> {
    return this.title$.asObservable();
  }

  public setTitle(title: string): void {
    setTimeout(() => {
      this.title$.next(title);
      this.title.setTitle(title);
    }, 0);
  }

  public getWithBackButton(): Observable<boolean> {
    return this.withBackButton$.asObservable();
  }

  public activateWithBackButton(): void {
    this.withBackButton$.next(true);
  }

  public disableWithBackButton(): void {
    this.withBackButton$.next(false);
  }

  public getTaskCount(): Observable<TaskCountDto[]> {
    return this.taskCount$.asObservable();
  }

  public setTaskCount(taskCount: TaskCountDto[]): void {
    this.taskCount$.next(taskCount);
  }

  public refreshTaskCount(delay: number = 10000): void {
    delay && this.refreshTaskCount$.next();
    setTimeout(() => {
      this.refreshTaskCount$.next();
    }, delay);
  }

  public getRefreshTaskCount(): Observable<void> {
    return this.refreshTaskCount$.asObservable();
  }

  public setDjplResponse(response: object): void {
    this.djplResponse$.next(response);
  }

  public setDjplFile(file: any): void {
    this.djplFile$.next(file);
  }

  public getDjplResponse(): Observable<object> {
    return this.djplResponse$.asObservable();
  }

  public getDjplFile(): Observable<any> {
    return this.djplFile$.asObservable();
  }
}
