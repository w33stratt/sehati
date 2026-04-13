import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PassengerVesselVoyage } from '@app/core/models/gen/passengerVesselVoyage';
import { Port } from '@app/core/models/gen/port';
import { Query } from "@app/core/models/query";
import { EnvironmentService } from "@app/core/services/environment.service";
import { PassengerPortService } from '@app/core/services/sehati/passengerPort.service';
import { PassengerVesselVoyageService } from '@app/core/services/sehati/passengerVesselVoyage.service';
import { SharedService } from '@app/core/services/shared.service';
import { debounceTime, forkJoin, ReplaySubject, Subject, takeUntil } from "rxjs";

const DEBOUNCE_TIME = 300;

@Component({
  selector: 'app-vessel-schedule',
  templateUrl: './vessel-schedule.component.html',
  styleUrl: './vessel-schedule.component.less'
})
export class VesselScheduleComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: PassengerVesselVoyage[] = [];
  totalEntities: number;

  filterForm: FormGroup;

  query: Query = {
    page: 1,
    perPage: 50,
    sort: 'estimatedDepartureDate',
    queryType: 'transits',
    keywords: '',
    fkPortOriginId: '',
    fkPortDestinationId: '',
    estimatedDepartureDate: new Date().toISOString().split('T')[0],
    timeZone: -(new Date().getTimezoneOffset() / 60),
  };

  defaultSort: string = 'order';
  isLoading: boolean = true;
  servicePortalUrl: string;

  portOriginSearch$: ReplaySubject<string> = new ReplaySubject(1);
  portDestinationSearch$: ReplaySubject<string> = new ReplaySubject(1);
  originPorts: Port[] = [];
  destinationPorts: Port[] = [];

  skeletonArray = Array(4).fill(0);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private environmentService: EnvironmentService,
    private formBuilder: FormBuilder,
    private passengerVesselVoyageService: PassengerVesselVoyageService,
    private passengerPortService: PassengerPortService,
    private sharedService: SharedService
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle("Jadwal Kapal");
    this.servicePortalUrl = this.environmentService.getEnvironment().servicePortalUrl;
    this.filterForm = this.createFilterForm(this.formBuilder);
    this.setQueryParamsListener();
    this.setupPortSearch();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  createFilterForm(formBuilder: FormBuilder): FormGroup {
    const form = formBuilder.group({
      keywords: ['', []],
      fkPortOriginId: ['', []],
      fkPortDestinationId: ['', []],
      estimatedDepartureDate: [new Date().toISOString().split('T')[0], []],
      timeZone: [-(new Date().getTimezoneOffset() / 60), []],
    });

    form.valueChanges
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((filter) => {
        this.onFilterChange(filter);
      });

    return form;
  }

  fetch(query: Query): void {
    
    query.queryType = 'transits';

    this.isLoading = true;
    let data$ = this.passengerVesselVoyageService.getAllAsync(query);
    let total$ = this.passengerVesselVoyageService.countAsync(query);

    forkJoin([data$, total$]).subscribe(([data, total]) => {
      this.entities = data;
      this.totalEntities = total;
      this.isLoading = false;
    });
  }

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroyed$))
      .subscribe(params => {
        let { page, perPage, keywords, sort, fkPortOriginId, fkPortDestinationId, timeZone, ...rest } = params;

        let query: Query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          keywords: keywords || this.query.keywords,
          fkPortOriginId: fkPortOriginId || this.query.fkPortOriginId,
          fkPortDestinationId: fkPortDestinationId || this.query.fkPortDestinationId,
          timeZone: parseInt(timeZone) || this.query.timeZone,
          ...rest
        };

        let emptyParams = Object.keys(params).length === 0;
        if (emptyParams) {
          let estimatedDepartureDate = new Date().toISOString().split('T')[0];
          query.estimatedDepartureDate = estimatedDepartureDate;
        }

        this.query = query;
        this.filterForm.patchValue(this.query, { emitEvent: false });
        this.fetch(this.query);
      });
  }

  onFilterChange(filter: any): void {
    filter.estimatedDepartureDate = filter.estimatedDepartureDate
      ? new Date(filter.estimatedDepartureDate).toISOString().split('T')[0]
      : null;

    filter.fkPortOriginId = filter.fkPortOriginId || '';
    filter.fkPortDestinationId = filter.fkPortDestinationId || '';

    this.query = { ...this.query, ...filter };
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }


  calculateDurationDetailed(departureDate?: Date, arrivalDate?: Date): { days: number; hours: number; minutes: number } | null {
    if (!departureDate || !arrivalDate) {
      return null;
    }

    const departure = new Date(departureDate).getTime();
    const arrival = new Date(arrivalDate).getTime();

    const durationInMilliseconds = arrival - departure;

    if (durationInMilliseconds < 0) {
      return null;
    }

    const totalMinutes = Math.floor(durationInMilliseconds / (1000 * 60));
    const days = Math.floor(totalMinutes / (24 * 60));
    const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
    const minutes = totalMinutes % 60;

    return { days, hours, minutes };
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

  handleError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
  }
}

