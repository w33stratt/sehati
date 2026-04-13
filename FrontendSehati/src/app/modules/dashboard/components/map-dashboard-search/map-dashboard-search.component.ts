import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DjplPort } from '@app/core/models/gen/djplPort';
import { DjplSatuanKerja } from '@app/core/models/gen/djplSatuanKerja';
import { DjplSbnp } from '@app/core/models/gen/djplSbnp';
import { DjplTersusTuks } from '@app/core/models/gen/djplTersusTuks';
import { DjplVesselAis } from '@app/core/models/gen/djplVesselAis';
import { Query } from '@app/core/models/query';
import { BehaviorSubject, debounceTime, filter, Observable, ReplaySubject, Subject, takeUntil } from 'rxjs';

enum SearchResultType {
  Vessel,
  Port,
  Tersus,
  Tuks,
  Upt,
  Sbnp
}

interface SearchResult {
  type: SearchResultType;
  data: DjplVesselAis | DjplPort | DjplSatuanKerja | DjplSbnp | DjplTersusTuks;
}

@Component({
  selector: 'app-map-dashboard-search',
  templateUrl: './map-dashboard-search.component.html',
  styleUrl: './map-dashboard-search.component.less',
})
export class MapDashboardSearchComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() vesselAises: DjplVesselAis[] = [];
  @Input() ports: DjplPort[] = [];
  @Input() tersuses: DjplTersusTuks[] = [];
  @Input() tukses: DjplTersusTuks[] = [];
  @Input() upts: DjplSatuanKerja[] = [];
  @Input() sbnps: DjplSbnp[] = [];
  @Output() search: EventEmitter<Query> = new EventEmitter();

  searchTerm: string = '';
  searchTerm$: ReplaySubject<string> = new ReplaySubject(1);
  searchResults: SearchResult[] = [];

  isLoading: boolean = true;
  isFocused: boolean = false;
  isFocusedSubject$: BehaviorSubject<boolean> = new BehaviorSubject(false);
  isFocused$: Observable<boolean> = this.isFocusedSubject$.pipe(debounceTime(300), takeUntil(this.destroyed$));

  SearchResultType = SearchResultType;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {
  }

  ngOnInit(): void {
    this.setupSearch();
    this.setQueryParamsListener();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete
  }

  onSearchTermChange(searchTerm: string): void {
    this.searchTerm = searchTerm;
    this.searchTerm$.next(searchTerm);
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.searchTerm$.next(null);
  }

  onSearchResultSelected(searchResult: SearchResult): void {
    if (searchResult.type === SearchResultType.Vessel) {
      let data = searchResult.data as DjplVesselAis;
      this.search.emit({ sVesselName: data.vesselName, sPortId: null, sUptId: null, sSbnpId: null });
    }

    if (searchResult.type === SearchResultType.Port) {
      let data = searchResult.data as DjplPort;
      this.search.emit({ sVesselName: null, sPortId: data.id, sUptId: null, sSbnpId: null });
    }

    if (searchResult.type === SearchResultType.Tersus) {
      let data = searchResult.data as DjplTersusTuks;
      this.search.emit({ sVesselName: null, sPortId: null, sTersusId: data.id, sTuksId: null, sUptId: null, sSbnpId: null });
    }

    if (searchResult.type === SearchResultType.Tuks) {
      let data = searchResult.data as DjplTersusTuks;
      this.search.emit({ sVesselName: null, sPortId: null, sTersusId: null, sTuksId: data.id, sUptId: null, sSbnpId: null });
    }

    if (searchResult.type === SearchResultType.Upt) {
      let data = searchResult.data as DjplSatuanKerja;
      this.search.emit({ sVesselName: null, sPortId: null, sUptId: data.id, sSbnpId: null });
    }

    if (searchResult.type === SearchResultType.Sbnp) {
      let data = searchResult.data as DjplSbnp;
      this.search.emit({ sVesselName: null, sPortId: null, sUptId: null, sSbnpId: data.id });
    }
  }

  searchDjplVesselAis(searchTerm: string): DjplVesselAis[] {
    return this.vesselAises.filter(vesselAis => {
      return vesselAis.vesselName.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1;
    })
  }

  searchPort(searchTerm: string): DjplPort[] {
    return this.ports.filter(port => {
      return port.name.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1;
    });
  }

  searchTersus(searchTerm: string): DjplTersusTuks[] {
    return this.tersuses.filter(tersus => {
      return tersus.companyName.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1;
    });
  }

  searchTuks(searchTerm: string): DjplTersusTuks[] {
    return this.tukses.filter(tuks => {
      return tuks.companyName.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1;
    });
  }

  searchUpt(searchTerm: string): DjplSatuanKerja[] {
    return this.upts.filter(upt => {
      return upt.name.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1;
    });
  }

  searchSbnp(searchTerm: string): DjplSbnp[] {
    return this.sbnps.filter(sbnp => {
      return sbnp.name.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1 
        || sbnp.dsiNumber.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1;
    });
  }

  setupSearch(): void {
    this.searchTerm$.pipe(
      debounceTime(300),
      filter(searchTerm => !searchTerm || searchTerm.length >= 3),
      takeUntil(this.destroyed$)
    ).subscribe(searchTerm => {
      if (!searchTerm) {
        this.searchResults = [];
        this.search.emit({ sVesselName: null, sPortId: null, sTersusTuksId: null, sUptId: null, sSbnpId: null });
        return;
      }

      let vesselAises: DjplVesselAis[] = this.searchDjplVesselAis(searchTerm);
      let ports: DjplPort[] = this.searchPort(searchTerm);
      let tersuses: DjplTersusTuks[] = this.searchTersus(searchTerm);
      let tukses: DjplTersusTuks[] = this.searchTuks(searchTerm);
      let upts: DjplSatuanKerja[] = this.searchUpt(searchTerm);
      let sbnps: DjplSbnp[] = this.searchSbnp(searchTerm);
      let searchResults: SearchResult[] = [
        ...vesselAises.map(e => { return { type: SearchResultType.Vessel, data: e } }),
        ...ports.map(e => { return { type: SearchResultType.Port, data: e } }),
        ...tersuses.map(e => { return { type: SearchResultType.Tersus, data: e } }),
        ...tukses.map(e => { return { type: SearchResultType.Tuks, data: e } }),
        ...upts.map(e => { return { type: SearchResultType.Upt, data: e } }),
        ...sbnps.map(e => { return { type: SearchResultType.Sbnp, data: e } }),
      ]

      this.searchResults = searchResults;
    })
  }

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroyed$))
      .subscribe(params => {
        let searchTerm = params['sVesselName'] || params['sPortId'] || params['sUptId'] || params['sSbnpId'] || params['sTersusTuksId'];
        if (searchTerm) {
          this.searchTerm = searchTerm;
          this.searchTerm$.next(searchTerm);
        }
      });
  }

  onFocus() {
    setTimeout(() => this.isFocusedSubject$.next(true), 0);
  }

  onBlur() {
    setTimeout(() => this.isFocusedSubject$.next(false), 0);
  }
}
