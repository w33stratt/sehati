import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPerpanjanganPengoperasianTuks } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuks";
import { PerpanjanganPengoperasianTuks } from "@app/core/models/gen/perpanjanganPengoperasianTuks";
import { Tuks } from "@app/core/models/gen/tuks";
import { BeritaAcaraPerpanjanganPengoperasianTuksService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTuks.service";
import { PerpanjanganPengoperasianTuksService } from "@app/core/services/sehati/perpanjanganPengoperasianTuks.service";
import { TuksService } from "@app/core/services/sehati/tuks.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Observable, Subject, map, switchMap, takeUntil } from "rxjs";

@Component({
  selector: 'app-perpanjangan-pengoperasian-tuks-form',
  templateUrl: './perpanjangan-pengoperasian-tuks-form.component.html',
  styleUrl: './perpanjangan-pengoperasian-tuks-form.component.less'
})
export class PerpanjanganPengoperasianTuksFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permit: PerpanjanganPengoperasianTuks;
  permitForm: FormGroup;
  isSubmitting: boolean = false;

  feasibleBeritaAcaras: BeritaAcaraPerpanjanganPengoperasianTuks[] = [];

  // VIEW PROPERITES
  tuksForView: Tuks;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private tuksService: TuksService,
    private permitService: PerpanjanganPengoperasianTuksService,
    private beritaAcaraService: BeritaAcaraPerpanjanganPengoperasianTuksService,
    private sharedService: SharedService,
  ) {
    this.permitForm = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Perpanjangan Pengoperasian Tuks');
    let permitId = parseInt(this.route.snapshot.params['permitId']);
    let permit$ = this.permitService.getAsync(permitId, { queryType: 'edit' })

    permit$.pipe(
      switchMap(permit => this.fetchAllFeasibleBeritaAcara$(permit.ossLicenseCode).pipe(
        map(beritaAcaras => [beritaAcaras, permit] as [BeritaAcaraPerpanjanganPengoperasianTuks[], PerpanjanganPengoperasianTuks])
      ))
    ).subscribe(([feasibleBeritaAcaras, entity]) => {      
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

  get f() { return this.permitForm.controls; }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      fkBeritaAcaraId: [null, [Validators.required]],
    });

    form.get('fkBeritaAcaraId').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe((beritaAcaraId) => {
        this.fetchBeritaAcara(beritaAcaraId);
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
          this.router.navigateByUrl('/layanan/tuks/perpanjangan/pengoperasian/permit');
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
      });
  }

  fetchAllFeasibleBeritaAcara$(ossLicenseCode: string): Observable<BeritaAcaraPerpanjanganPengoperasianTuks[]> {
    return this.beritaAcaraService.getAllFeasibleForPermitAsync({ ossLicenseCode: ossLicenseCode });
  }

  fetchAllFeasibleBeritaAcara(ossLicenseCode: string): void {
    this.fetchAllFeasibleBeritaAcara$(ossLicenseCode)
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
