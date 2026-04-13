import { Component, OnDestroy, OnInit } from '@angular/core';
import { combineLatest, filter, fromEvent, Subject, takeUntil } from 'rxjs';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.less'],
})
export class AppComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  constructor(
    private authService: AuthService
  ) {
  }

  ngOnInit(): void {
    this.setChatwoodUser();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setChatwoodUser(): void {
    let chatwootReady$ = fromEvent(window, 'chatwoot:ready');
    let getCurrentUser$ = this.authService.getCurrentUser().pipe(filter(user => !!user));    

    combineLatest([chatwootReady$, getCurrentUser$])
      .pipe(takeUntil(this.destroyed$))
      .subscribe(([chatwootReady, user]) => {
        let chatwoot = chatwootReady['currentTarget']['$chatwoot'];
        chatwoot.setUser(user.username, {
          email: user.email,
          name: user.full_name,
        });
      });
  }
}
