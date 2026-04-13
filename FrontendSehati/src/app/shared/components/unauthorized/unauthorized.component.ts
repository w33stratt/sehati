import { Component, OnDestroy, OnInit } from '@angular/core';
import { User } from '@app/core/models/user';
import { AuthService } from '@app/core/services/auth.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-unauthorized',
  styleUrls: ['./unauthorized.component.less'],
  templateUrl: './unauthorized.component.html',
})
export class UnauthorizedComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  user: User;
  hasEmptyRole: boolean;

  constructor(
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.authService.getCurrentUser()
      .pipe(takeUntil(this.destroyed$))
      .subscribe(user => {
        this.user = user;
        this.hasEmptyRole = user.role.length === 0;
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  logout(): void {
    this.authService.logout(false);
  }
}