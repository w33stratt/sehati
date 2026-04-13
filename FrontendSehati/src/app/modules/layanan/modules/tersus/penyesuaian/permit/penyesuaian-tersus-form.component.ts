import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPenyesuaianTersus } from "@app/core/models/gen/beritaAcaraPenyesuaianTersus";
import { PenyesuaianTersus } from "@app/core/models/gen/penyesuaianTersus";
import { PenyesuaianTersusCategory } from "@app/core/models/gen/penyesuaianTersusCategory";
import { Tersus } from "@app/core/models/gen/tersus";
import { BeritaAcaraPenyesuaianTersusService } from "@app/core/services/sehati/beritaAcaraPenyesuaianTersus.service";
import { PenyesuaianTersusService } from "@app/core/services/sehati/penyesuaianTersus.service";
import { TersusService } from "@app/core/services/sehati/tersus.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Observable, Subject, forkJoin, takeUntil } from "rxjs";

@Component({
  selector: 'app-penyesuaian-tersus-form',
  templateUrl: './penyesuaian-tersus-form.component.html',
  styleUrl: './penyesuaian-tersus-form.component.less'
})
export class PenyesuaianTersusFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permit: PenyesuaianTersus;
  permitForm: FormGroup;
  isSubmitting: boolean = false;

  tersus: Tersus;
  feasibleBeritaAcaras: BeritaAcaraPenyesuaianTersus[] = [];
  category: PenyesuaianTersusCategory;

  // VIEW PROPERITES
  tersusForView: Tersus;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private tersusService: TersusService,
    private permitService: PenyesuaianTersusService,
    private beritaAcaraService: BeritaAcaraPenyesuaianTersusService,
    private sharedService: SharedService,
  ) {
    this.permitForm = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Penyesuaian Tersus');
    let permitId = parseInt(this.route.snapshot.params['permitId']);
    let permit$ = this.permitService.getAsync(permitId, { queryType: 'edit' });

    forkJoin([
      this.fetchAllFeasibleBeritaAcara$(),
      permit$,
    ]).subscribe(([feasibleBeritaAcaras, entity]) => {
      this.permit = entity;
      this.permitForm.patchValue(entity, { emitEvent: false });

      if (entity.tersus) {
        feasibleBeritaAcaras = [...feasibleBeritaAcaras, entity.beritaAcara];
        this.fetchTersusForView(entity.fkTersusId);
      }

      this.feasibleBeritaAcaras = feasibleBeritaAcaras;
    });
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.permitForm.controls; }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      fkBeritaAcaraId: [null, [Validators.required]],
    });

    form.get('fkBeritaAcaraId').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe((beritaAcaraId) => {
        beritaAcaraId && this.fetchBeritaAcara(beritaAcaraId);
      });

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.permitForm);
    if (this.permitForm.invalid)
      return;

    this.isSubmitting = true;
    this.permitService.createOrUpdateAsync(this.permitForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.permitForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/layanan/tersus/penyesuaian/permit');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  fetchBeritaAcara(beritaAcaraId: number): void {
    this.beritaAcaraService
      .getAsync(beritaAcaraId, { queryType: 'full' })
      .subscribe((beritaAcara) => {
        this.tersusForView = beritaAcara.tersus;
        this.category = beritaAcara.category;
      });
  }

  fetchAllFeasibleBeritaAcara$(): Observable<BeritaAcaraPenyesuaianTersus[]> {
    return this.beritaAcaraService.getAllFeasibleForPermitAsync();
  }

  fetchAllFeasibleBeritaAcara(): void {
    this.fetchAllFeasibleBeritaAcara$()
      .subscribe((beritaAcaras) => {
        this.feasibleBeritaAcaras = beritaAcaras;
      });
  }

  fetchTersusForView(tersusId: number): void {
    this.tersusService
      .getAsync(tersusId, { queryType: 'full' })
      .subscribe((tersus) => {
        this.tersusForView = tersus;
      });
  }

  back(): void {
    this.location.back();
  }
}
