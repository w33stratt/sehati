import { Directive, Input, OnDestroy, TemplateRef, ViewContainerRef } from "@angular/core";
import { AuthService } from "@app/core/services/auth.service";
import { Subject, takeUntil } from "rxjs";

@Directive({
  selector: "[exceptRole]"
})
export class ExceptRoleDirective implements OnDestroy {
  destroyed$: Subject<void> = new Subject();

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService
  ) {
  }

  @Input() set exceptRole(role: string | string[]) {
    this.authService
      .isUserInRoles(role)
      .pipe(takeUntil(this.destroyed$))
      .subscribe(e => {
        if (!e) {
          this.viewContainer.createEmbeddedView(this.templateRef);
        } else {
          this.viewContainer.clear();
        }
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}
