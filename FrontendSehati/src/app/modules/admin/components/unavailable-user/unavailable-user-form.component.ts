import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { getFormValidationErrors, validateAllFormFields } from '@app/core/helpers/form';
import { SehatiUser } from '@app/core/models/gen/sehatiUser';
import { Query } from '@app/core/models/query';
import { SehatiUserService } from '@app/core/services/sehati/sehatiUser.service';
import { UnavailableUserService } from '@app/core/services/sehati/unavailableUser.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ReplaySubject, Subject, debounceTime, takeUntil } from 'rxjs';

@Component({
  selector: 'app-unavailable-user-form',
  styleUrls: ['./unavailable-user-form.component.less'],
  templateUrl: 'unavailable-user-form.component.html',
})
export class UnavailableFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  evaluatorSearch$: ReplaySubject<string> = new ReplaySubject(1);

  form: FormGroup;
  isSubmitting: boolean = false;
  evaluators: SehatiUser[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private sharedService: SharedService,
    private sehatiUserService: SehatiUserService,
    private unavailableUserService: UnavailableUserService
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Evaluator Berhalangan');
    this.form = this.createForm(this.formBuilder);

    let unavailableUserId: number =
      this.route.snapshot.params['unavailableUserId'];
    unavailableUserId &&
      this.unavailableUserService
        .getAsync(unavailableUserId, { queryType: 'list' })
        .subscribe((entity) => {
          this.form.patchValue(entity);
          this.onSearchEvaluator(entity.sehatiUser.fullName);
        });

    this.setupEvaluatorSearch();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.form.controls;
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      id: [0, []],
      fkUserId: [null, [Validators.required]],
    });
  }

  setupEvaluatorSearch(): void {
    this.evaluatorSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        let query: Query = {};
        if (keywords) query.keywords = keywords;

        this.sehatiUserService.getAllAsync(query).subscribe((entity) => {
          this.evaluators = entity;
        });
      });
  }

  onSubmit(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) {
      getFormValidationErrors(this.form);
      return;
    }

    this.isSubmitting = true;
    this.unavailableUserService.createOrUpdateAsync(this.form.value).subscribe({
      next: (result) => {
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.form.get('id').patchValue(result);
        this.isSubmitting = false;
        this.router.navigateByUrl('/admin/unavailable-user');
      },
      error: (error) => {
        let message = error.error?.detail || 'Penyimpanan gagal.';
        this.notification.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  onSearchEvaluator(keywords: string): void {
    if (keywords.length < 3) {
      return;
    }

    this.evaluatorSearch$.next(keywords);
  }

  onEvaluatorChange(selectedEvaluatorId: any): void {
    this.form.patchValue({
      sehatiUser: this.evaluators.find(
        (evaluator) => evaluator.id === selectedEvaluatorId
      ),
    });
  }

  onCancel(): void {
    this.location.back();
  }
}
