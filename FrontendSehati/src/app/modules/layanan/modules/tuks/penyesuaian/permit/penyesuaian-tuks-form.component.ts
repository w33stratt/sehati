import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPenyesuaianTuks } from "@app/core/models/gen/beritaAcaraPenyesuaianTuks";
import { LayananChecklist } from "@app/core/models/gen/layananChecklist";
import { LayananType } from "@app/core/models/gen/layananType";
import { PenyesuaianTuks } from "@app/core/models/gen/penyesuaianTuks";
import { PenyesuaianTuksCategory } from "@app/core/models/gen/penyesuaianTuksCategory";
import { PenyesuaianTuksChecklist } from "@app/core/models/gen/penyesuaianTuksChecklist";
import { Tuks } from "@app/core/models/gen/tuks";
import { BeritaAcaraPenyesuaianTuksService } from "@app/core/services/sehati/beritaAcaraPenyesuaianTuks.service";
import { LayananChecklistService } from "@app/core/services/sehati/layananChecklist.service";
import { PenyesuaianTuksService } from "@app/core/services/sehati/penyesuaianTuks.service";
import { TuksService } from "@app/core/services/sehati/tuks.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Observable, Subject, forkJoin, map, switchMap, takeUntil } from "rxjs";

@Component({
  selector: 'app-penyesuaian-tuks-form',
  templateUrl: './penyesuaian-tuks-form.component.html',
  styleUrl: './penyesuaian-tuks-form.component.less'
})
export class PenyesuaianTuksFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permit: PenyesuaianTuks;
  permitForm: FormGroup;
  isSubmitting: boolean = false;

  tuks: Tuks;
  feasibleBeritaAcaras: BeritaAcaraPenyesuaianTuks[] = [];
  category: PenyesuaianTuksCategory;

  // VIEW PROPERITES
  tuksForView: Tuks;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private tuksService: TuksService,
    private permitService: PenyesuaianTuksService,
    private beritaAcaraService: BeritaAcaraPenyesuaianTuksService,
    private sharedService: SharedService,
  ) {
    this.permitForm = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Penyesuaian Tuks');
    let permitId = parseInt(this.route.snapshot.params['permitId']);
    let permit$ = this.permitService.getAsync(permitId, { queryType: 'edit' });

    forkJoin([
      this.fetchAllFeasibleBeritaAcara$(),
      permit$,
    ]).subscribe(([feasibleBeritaAcaras, entity]) => {
      this.permit = entity;
      this.permitForm.patchValue(entity, { emitEvent: false });

      if (entity.tuks) {
        feasibleBeritaAcaras = [...feasibleBeritaAcaras, entity.beritaAcara];
        this.fetchTuksForView(entity.fkTuksId);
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
          this.router.navigateByUrl('/layanan/tuks/penyesuaian/permit');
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
        this.tuksForView = beritaAcara.tuks;
        this.category = beritaAcara.category;
      });
  }

  fetchAllFeasibleBeritaAcara$(): Observable<BeritaAcaraPenyesuaianTuks[]> {
    return this.beritaAcaraService.getAllFeasibleForPermitAsync();
  }

  fetchAllFeasibleBeritaAcara(): void {
    this.fetchAllFeasibleBeritaAcara$()
      .subscribe((beritaAcaras) => {
        this.feasibleBeritaAcaras = beritaAcaras;
      });
  }

  fetchTuksForView(tuksId: number): void {
    this.tuksService
      .getAsync(tuksId, { queryType: 'full' })
      .subscribe((tuks) => {
        this.tuksForView = tuks;
      });
  }

  back(): void {
    this.location.back();
  }
}
