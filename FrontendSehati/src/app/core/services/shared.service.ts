import { Injectable, signal, Signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { BehaviorSubject, Observable, ReplaySubject, Subject } from 'rxjs';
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
  private taskCount$: ReplaySubject<TaskCountDto[]> = new ReplaySubject(1);
  private showAnnouncements$: BehaviorSubject<boolean> = new BehaviorSubject(true);

  private openMenu$ = signal<{ [key: string]: boolean }>({});
  private layananCategory$: ReplaySubject<string> = new ReplaySubject(1);

  constructor(
    private route: ActivatedRoute,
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

  public getTitle(): Observable<string> {
    return this.title$.asObservable();
  }

  public setTitle(title: string): void {
    setTimeout(() => {
      this.title$.next(title);
      this.title.setTitle(title);
    }, 0);
  }

  public getOpenMenu(): Signal<{ [key: string]: boolean }> {
    return this.openMenu$;
  }

  public setOpenMenu(value: { [key: string]: boolean }): void {
    this.openMenu$.update(openMenu => {
      //console.log({ ...openMenu, ...value })
      return { ...openMenu, ...value }
    });
  }

  public updateOpenMenu(value: string | string[]): void {
    let values = Array.isArray(value) ? value : [value];
    let newOpenMenu = {};

    values.forEach(value => {
      newOpenMenu[value] = true;
    })

    this.setOpenMenu(newOpenMenu);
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

  public getLayananCategory(): Observable<string> {
    return this.layananCategory$.asObservable();
  }

  public setLayananCategory(category: string): void {
    this.layananCategory$.next(category);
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

  public getShowAnnouncements(): Observable<boolean> {
    return this.showAnnouncements$.asObservable();
  }

  public setShowAnnouncements(showAnnouncementModals: boolean): void {
    this.showAnnouncements$.next(showAnnouncementModals);
  }
}
