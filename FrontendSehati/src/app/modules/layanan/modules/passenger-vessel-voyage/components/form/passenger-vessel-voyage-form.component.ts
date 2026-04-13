import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { Company } from '@app/core/models/gen/company';
import { PassengerPort } from '@app/core/models/gen/passengerPort';
import { PassengerVesselVoyageRouteType } from '@app/core/models/gen/passengerVesselVoyageRouteType';
import { PassengerVesselVoyageTransit } from '@app/core/models/gen/passengerVesselVoyageTransit';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Query } from '@app/core/models/query';
import { AuthService } from '@app/core/services/auth.service';
import { CompanyService } from '@app/core/services/sehati/company.service';
import { PassengerPortService } from '@app/core/services/sehati/passengerPort.service';
import { PassengerVesselVoyageService } from '@app/core/services/sehati/passengerVesselVoyage.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { debounceTime, filter, map, ReplaySubject, Subject, takeUntil } from 'rxjs';

const DEBOUNCE_TIME = 300;

@Component({
  selector: 'app-passenger-vessel-voyage-form',
  templateUrl: './passenger-vessel-voyage-form.component.html',
  styleUrls: ['./passenger-vessel-voyage-form.component.less'],
})
export class PassengerVesselVoyageFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  isSubmitting: boolean = false;

  form: FormGroup;

  companySearch$: ReplaySubject<string> = new ReplaySubject(1);
  selectedCompany: Company;
  companies: Company[] = [];

  portOriginSearch$: ReplaySubject<string> = new ReplaySubject(1);
  portDestinationSearch$: ReplaySubject<string> = new ReplaySubject(1);
  originPorts: PassengerPort[] = [];
  destinationPorts: PassengerPort[] = [];

  SehatiRole = SehatiRole;

  PassengerVesselVoyageRouteType = PassengerVesselVoyageRouteType;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sharedService: SharedService,
    private location: Location,
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private notificationService: NzNotificationService,
    private companyService: CompanyService,
    private passengerVesselVoyageService: PassengerVesselVoyageService,
    private passengerPortService: PassengerPortService,
  ) {
    this.form = this.createForm(this.formBuilder);
  }

  get f() {
    return this.form.controls;
  }

  async ngOnInit() {
    this.sharedService.setTitle('Form Jadwal Keberangkatan Kapal');

    let id = parseInt(this.route.snapshot.params['id']);
    if (id) {
      let entity$ = this.passengerVesselVoyageService.getAsync(id, { queryType: 'full' });

      entity$.subscribe(async (entity) => {
        this.companies = [entity.owner];
        this.form.patchValue(entity);

        if (entity.portOfOrigin) {
          this.originPorts = [entity.portOfOrigin];
        }

        if (entity.portOfDestination) {
          this.destinationPorts = [entity.portOfDestination];
        }

        if (entity.transits) {
          this.form.get('transits').patchValue(entity.transits);
        } else {
          this.form.get('transits').patchValue([]);
        }
      });
    } else {
      this.form.get('transits').patchValue([]);
    }

    this.setupCompanyIdListener();
    this.setupCompanySearch();
    this.setupPortSearch();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setupCompanySearch(): void {
    this.companySearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.companyService
          .getAllAsync({ queryType: 'full', keywords: keywords })
          .subscribe((companies) => {
            this.companies = companies;
          });
      });
  }

  setupCompanyIdListener(): void {
    this.authService
      .getCurrentUser()
      .pipe(
        map((user) => user.nib),
        filter((nib) => !!nib),
        takeUntil(this.destroyed$),
      )
      .subscribe((nib) => {
        this.fetchCompany(nib);
      });
  }

  fetchCompany(id: string): void {
    this.companyService.getAsync(id, { queryType: 'full' }).subscribe((company) => {
      this.companies = [company];
      this.form.get('fkOwnerId').patchValue(company.id);
    });
  }

  onSearchCompany(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.companySearch$.next(keywords);
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      vesselName: [null, [Validators.required]],
      vesselCallSign: [null, [Validators.required]],
      routeNumber: [null, [Validators.required]],
      routeType: [null, [Validators.required]],
      estimatedArrivalDate: [null, [Validators.required]],
      estimatedDepartureDate: [null, [Validators.required]],
      actualArrivalDate: [null, []],
      actualDepartureDate: [null, []],
      vesselGrossTonnage: [null, [Validators.required]],
      vesselPassengerCapacity: [null, [Validators.required]],
      fkOwnerId: [null, [Validators.required]],
      fkPortOfOriginId: [null, [Validators.required]],
      fkPortOfDestinationId: [null, [Validators.required]],
      transits: [null, []],
    });

    form
      .get('fkOwnerId')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((companyId) => {
        let company = this.companies.find((e) => e.id === companyId);
        if (!company) {
          this.selectedCompany = null;
        } else {
          this.selectedCompany = company;
        }
      });

    return form;
  }

  setupPortSearch(): void {
    this.portOriginSearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        let query: Query = { isActive: true, queryType: 'region' };
        if (keywords) query.keywords = keywords;

        this.passengerPortService.getAllAsync(query).subscribe((ports) => {
          this.originPorts = ports;
        });
      });

    this.portDestinationSearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        let query: Query = { isActive: true, queryType: 'region' };
        if (keywords) query.keywords = keywords;

        this.passengerPortService.getAllAsync(query).subscribe((ports) => {
          this.destinationPorts = ports;
        });
      });
  }

  onSearchOriginPort(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.portOriginSearch$.next(keywords);
  }

  onSearchDestinationPort(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.portDestinationSearch$.next(keywords);
  }

  back(): void {
    this.location.back();
  }

  onSubmit(): void {
    if (!this.form.valid) {
      validateAllFormFields(this.form);
      return;
    }

    this.isSubmitting = true;
    const { ...rest } = this.form.value;
    this.passengerVesselVoyageService.createOrUpdateAsync(this.form.value).subscribe({
      next: (result) => {
        this.notificationService.success(null, 'Penyimpanan berhasil.');
        this.form.get('id').patchValue(result);
        this.isSubmitting = false;

        this.router.navigateByUrl('/layanan/passenger-vessel-voyage');
        return;
      },
      error: (error) => {
        let message = error.error?.detail || 'Penyimpanan gagal.';
        this.notificationService.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  onTransitsChange(transits: PassengerVesselVoyageTransit[]): void {
    this.form.get('transits').patchValue(transits);
  }
}
