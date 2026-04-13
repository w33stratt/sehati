import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { BeritaAcaraPengoperasianTuks } from '@app/core/models/gen/beritaAcaraPengoperasianTuks';
import { PengoperasianTuks } from '@app/core/models/gen/pengoperasianTuks';
import { Tuks } from '@app/core/models/gen/tuks';
import { BeritaAcaraPengoperasianTuksService } from '@app/core/services/sehati/beritaAcaraPengoperasianTuks.service';
import { PengoperasianTuksService } from '@app/core/services/sehati/pengoperasianTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { forkJoin, Observable, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-pengoperasian-tuks-form',
  templateUrl: './pengoperasian-tuks-form.component.html',
  styleUrl: './pengoperasian-tuks-form.component.less',
})
export class PengoperasianTuksFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permit: PengoperasianTuks;
  permitForm: FormGroup;
  isSubmitting: boolean = false;

  feasibleBeritaAcaras: BeritaAcaraPengoperasianTuks[] = [];

  // VIEW PROPERITES
  tuksForView: Tuks;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private tuksService: TuksService,
    private permitService: PengoperasianTuksService,
    private beritaAcaraService: BeritaAcaraPengoperasianTuksService,
    private sharedService: SharedService
  ) {
    this.permitForm = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Pengoperasian Tuks');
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

  get f() {
    return this.permitForm.controls;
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
        this.router.navigateByUrl('/layanan/tuks/pengoperasian/permit');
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

  fetchTuksForView(tuksId: number): void {
    this.tuksService
      .getAsync(tuksId, { queryType: 'full' })
      .subscribe((tuks) => {
        this.tuksForView = tuks;
      });
  }

  fetchAllFeasibleBeritaAcara$(): Observable<BeritaAcaraPengoperasianTuks[]> {
    return this.beritaAcaraService.getAllFeasibleForPermitAsync();
  }

  fetchAllFeasibleTuks(): void {
    this.fetchAllFeasibleBeritaAcara$().subscribe((beritaAcaras) => {
      this.feasibleBeritaAcaras = beritaAcaras;
    });
  }

  back(): void {
    this.location.back();
  }
}
