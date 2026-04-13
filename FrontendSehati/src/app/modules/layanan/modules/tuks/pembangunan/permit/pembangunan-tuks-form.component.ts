import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { BeritaAcaraPembangunanTuks } from '@app/core/models/gen/beritaAcaraPembangunanTuks';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { Tuks } from '@app/core/models/gen/tuks';
import { BeritaAcaraPembangunanTuksService } from '@app/core/services/sehati/beritaAcaraPembangunanTuks.service';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { forkJoin, Observable, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-pembangunan-tuks-form',
  templateUrl: './pembangunan-tuks-form.component.html',
  styleUrl: './pembangunan-tuks-form.component.less',
})
export class PembangunanTuksFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permit: PembangunanTuks;
  permitForm: FormGroup;
  isSubmitting: boolean = false;

  feasibleBeritaAcaras: BeritaAcaraPembangunanTuks[] = [];

  // VIEW PROPERITES
  tuksForView: Tuks;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private tuksService: TuksService,
    private beritaAcaraService: BeritaAcaraPembangunanTuksService,
    private permitService: PembangunanTuksService,
    private sharedService: SharedService
  ) {
    this.permitForm = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Pembangunan Tuks');
    let permitId = parseInt(this.route.snapshot.params['permitId']);
    let permit$ = this.permitService.getAsync(permitId, { queryType: 'edit' });

    forkJoin([
      this.fetchAllFeasibleBeritaAcara$(),
      permit$,
    ]).subscribe(([feasibleBeritaAcaras, entity]) => {
      this.permit = entity;
      this.permitForm.patchValue(entity, { emitEvent: false });

      if (entity.tuks) {
        feasibleBeritaAcaras = [...feasibleBeritaAcaras, entity.beritaAcara]; // Add self for edit
        this.fetchTuksForView(entity.fkTuksId); // Why? because we need full tuks data
      }

      this.feasibleBeritaAcaras = feasibleBeritaAcaras;
    });
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.permitForm.controls;
  }
  get tuksForm() {
    return this.permitForm.get('tuks') as FormGroup;
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      fkBeritaAcaraId: [null, [Validators.required]],
    });

    form
      .get('fkBeritaAcaraId')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((beritaAcaraId) => {
        beritaAcaraId && this.fetchBeritaAcara(beritaAcaraId);
      });

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.permitForm);
    if (this.permitForm.invalid) return;

    this.isSubmitting = true;
    this.permitService.createOrUpdateAsync(this.permitForm.value).subscribe({
      next: (result) => {
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.permitForm.get('id').patchValue(result);
        this.isSubmitting = false;
        this.router.navigateByUrl('/layanan/tuks/pembangunan/permit');
      },
      error: (error) => {
        let message = error.error?.detail || 'Penyimpanan gagal.';
        this.notification.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  fetchBeritaAcara(beritaAcaraId: number): void {
    this.beritaAcaraService
      .getAsync(beritaAcaraId, { queryType: 'full' })
      .subscribe((beritaAcara) => {
        this.tuksForView = beritaAcara.tuks;
      });
  }

  fetchAllFeasibleBeritaAcara$(): Observable<BeritaAcaraPembangunanTuks[]> {
    return this.beritaAcaraService.getAllFeasibleForPermitAsync();
  }

  fetchAllFeasibleTuks(): void {
    this.fetchAllFeasibleBeritaAcara$().subscribe((beritaAcaras) => {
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
