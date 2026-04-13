import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPerpanjanganPengoperasianTersus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersus";
import { PerpanjanganPengoperasianTersus } from "@app/core/models/gen/perpanjanganPengoperasianTersus";
import { Tersus } from "@app/core/models/gen/tersus";
import { BeritaAcaraPerpanjanganPengoperasianTersusService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTersus.service";
import { PerpanjanganPengoperasianTersusService } from "@app/core/services/sehati/perpanjanganPengoperasianTersus.service";
import { TersusService } from "@app/core/services/sehati/tersus.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Observable, Subject, map, switchMap, takeUntil } from "rxjs";

@Component({
  selector: 'app-perpanjangan-pengoperasian-tersus-form',
  templateUrl: './perpanjangan-pengoperasian-tersus-form.component.html',
  styleUrl: './perpanjangan-pengoperasian-tersus-form.component.less'
})
export class PerpanjanganPengoperasianTersusFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  permit: PerpanjanganPengoperasianTersus;
  permitForm: FormGroup;
  isSubmitting: boolean = false;

  feasibleBeritaAcaras: BeritaAcaraPerpanjanganPengoperasianTersus[] = [];

  // VIEW PROPERITES
  tersusForView: Tersus;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private tersusService: TersusService,
    private permitService: PerpanjanganPengoperasianTersusService,
    private beritaAcaraService: BeritaAcaraPerpanjanganPengoperasianTersusService,
    private sharedService: SharedService,
  ) {
    this.permitForm = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Perpanjangan Pengoperasian Tersus');
    let permitId = parseInt(this.route.snapshot.params['permitId']);
    let permit$ = this.permitService.getAsync(permitId, { queryType: 'edit' })

    permit$.pipe(
      switchMap(permit => this.fetchAllFeasibleBeritaAcara$(permit.ossLicenseCode).pipe(
        map(beritaAcaras => [beritaAcaras, permit] as [BeritaAcaraPerpanjanganPengoperasianTersus[], PerpanjanganPengoperasianTersus])
      ))
    ).subscribe(([feasibleBeritaAcaras, entity]) => {      
      this.permit = entity;
      this.permitForm.patchValue(entity, { emitEvent: false });
      
      if (entity.tersus) {
        feasibleBeritaAcaras = [...feasibleBeritaAcaras, entity.beritaAcara]; // Add self for edit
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
          this.router.navigateByUrl('/layanan/tersus/perpanjangan/pengoperasian/permit');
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
      });
  }

  fetchAllFeasibleBeritaAcara$(ossLicenseCode: string): Observable<BeritaAcaraPerpanjanganPengoperasianTersus[]> {
    return this.beritaAcaraService.getAllFeasibleForPermitAsync({ ossLicenseCode: ossLicenseCode });
  }

  fetchAllFeasibleBeritaAcara(ossLicenseCode: string): void {
    this.fetchAllFeasibleBeritaAcara$(ossLicenseCode)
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
