import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { LayananTariffType } from "@app/core/models/gen/layananTariffType";
import { LayananType } from "@app/core/models/gen/layananType";
import { Tariff } from "@app/core/models/gen/tariff";
import { LayananTypeConfigs } from "@app/core/models/layanan.config";
import { Query } from "@app/core/models/query";
import { LayananTariffService } from "@app/core/services/sehati/layananTariff.service";
import { TariffService } from "@app/core/services/sehati/tariff.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { ReplaySubject, Subject, debounceTime, takeUntil } from "rxjs";

@Component({
  selector: 'app-layanan-tariff-form',
  styleUrls: ['./layanan-tariff-form.component.less'],
  templateUrl: './layanan-tariff-form.component.html'
})
export class LayananTariffFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  
  form: FormGroup;
  isSubmitting: boolean = false; 

  tariffs: Tariff[] = [];
  tariffSearch$: ReplaySubject<string> = new ReplaySubject(1);

  layananTypeConfigs = LayananTypeConfigs;
  LayananTariffType = LayananTariffType;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private sharedService: SharedService,
    private layananTariffService: LayananTariffService,
    private tariffService: TariffService,
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Layanan Tarif');
    this.form = this.createForm(this.formBuilder);

    let id: string = this.route.snapshot.params['layananTariffId'];
    id && this.layananTariffService
      .getAsync(parseInt(id), { queryType: 'list' })
      .subscribe(entity => {
        this.form.patchValue(entity);
        this.onSearchTariff(entity.tariff.description);
      });

    this.setupTariffSearch();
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
      type: [null, [Validators.required]],
      tariffType: [null, []],
      tariff: [null, []],      
      fkTariffId: [null, [Validators.required]],
    });
  }

  onSearchTariff(keywords: string): void {
    this.tariffSearch$.next(keywords);
  }

  setupTariffSearch(): void {
    this.tariffSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(keywords => {
        let query: Query = { types: [4], complete: true };
        if (keywords)
          query.keywords = keywords;

        this.tariffService
          .getAllAsync(query)
          .subscribe(tariffs => {
            this.tariffs = tariffs;
          });
      });
  }

  onSubmit(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) { return; }

    this.isSubmitting = true;
    this.layananTariffService
      .createOrUpdateAsync(this.form.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.form.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/layanan-tariff');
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