import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { Tariff } from "@app/core/models/gen/tariff";
import { Query } from "@app/core/models/query";
import { TariffService } from "@app/core/services/sehati/tariff.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { ReplaySubject, Subject, debounceTime, takeUntil } from "rxjs";

@Component({
  selector: 'app-tariff-form',
  styleUrls: ['./tariff-form.component.less'],
  templateUrl: './tariff-form.component.html'
})
export class TariffFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  tariffSearch$: ReplaySubject<string> = new ReplaySubject(1);

  form: FormGroup;
  isSubmitting: boolean = false;

  tariffs: Tariff[] = [];
  parents: Tariff[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private sharedService: SharedService,
    private tariffService: TariffService,
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Tarif');
    this.form = this.createForm(this.formBuilder);

    let id: string = this.route.snapshot.params['tariffId'];
    id && this.tariffService
      .getAsync(parseInt(id))
      .subscribe(entity => {
        this.form.patchValue(entity);
        this.onSearchParent(entity.description);
      });

    this.setupParentSearch();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.form.controls; }

  createForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      id: [0, []],
      path: [null, [Validators.required]],
      description: [null, [Validators.required]],
      fullDescription: [null, [Validators.required]],
      code: [null, [Validators.required]],
      satkerCode: [null, [Validators.required]],
      ppCode: [null, [Validators.required]],
      pnbpType: [null, [Validators.required]],
      mpnCode: [null, [Validators.required]],
      currencyCode: [null, [Validators.required]],
      accountCode: [null, [Validators.required]],
      accountName: [null, [Validators.required]],
      unit: [null, [Validators.required]],
      nominal: [0, [Validators.required]],
      percentage: [0, [Validators.required]],
      isActive: [true, [Validators.required]],
      parent: [null, []],
      fkParentId: [null, []],
    });
  }

  onSearchParent(keywords: string): void {
    this.tariffSearch$.next(keywords);
  }

  setupParentSearch(): void {
    this.tariffSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(keywords => {
        let query: Query = { type: 'full', keywords: keywords }
        if (keywords)
          query.keywords = keywords;

        this.tariffService
          .getAllAsync(query)
          .subscribe(tariffs => {
            this.parents = tariffs;
          });
      });
  }

  onSubmit(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) { return; }

    this.isSubmitting = true;
    this.tariffService
      .createOrUpdateAsync(this.form.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.form.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/tariff');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  back(): void {
    this.location.back();
  }
}