import { Directive, Input, OnDestroy, TemplateRef, ViewContainerRef } from "@angular/core";
import { ClaimDto } from "@app/core/models/gen/claimDto";
import { AuthService } from "@app/core/services/auth.service";
import { Subject, takeUntil } from "rxjs";

@Directive({
  selector: "[hasClaim]"
})
export class HasClaimDirective implements OnDestroy {
  destroyed$: Subject<void> = new Subject();

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService
  ) {
  }

  @Input() set hasClaim(claim: ClaimDto | ClaimDto[]) {
    this.authService
      .isUserHasClaims(claim)
      .pipe(takeUntil(this.destroyed$))
      .subscribe(e => {
        if (e) {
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
