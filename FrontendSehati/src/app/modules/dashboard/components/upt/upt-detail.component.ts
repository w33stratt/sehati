import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Color, hexToRgb, Solver } from '@app/core/helpers/color';
import { DjplSatuanKerja } from '@app/core/models/gen/djplSatuanKerja';
import { DjplSatuanKerjaService } from '@app/core/services/dwh/djplSatuanKerja.service';
import { DjplVesselService } from '@app/core/services/dwh/djplVessel.service';
import { LeafletDirective } from '@asymmetrik/ngx-leaflet';
import L from 'leaflet';
import { MapOptions } from 'leaflet';
import { forkJoin, Observable, Subject } from 'rxjs';
import { getUptColor } from '../../configs/upt.config';
import { DjplPort } from '@app/core/models/gen/djplPort';
import { DjplPortService } from '@app/core/services/dwh/djplPort';
import { getPortColor } from '../../configs/port.config';
import { DjplStateVesselService } from '@app/core/services/dwh/djplStateVessel.service';
import { DjplStateVessel } from '@app/core/models/gen/djplStateVessel';
import { DjplVesselItemServiceCenter } from '@app/core/models/gen/djplVesselItemServiceCenter';
import { DjplVesselItemServiceCenterService } from '@app/core/services/dwh/djplVesselItemServiceCenter.service';
import { Query } from '@app/core/models/query';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { getNzSortString } from '@app/core/helpers/sort';
import { DjplNavigationDistrictAreaService } from '@app/core/services/dwh/djplNavigationDistrictArea.service';
import { DjplNavigationDistrictArea } from '@app/core/models/gen/djplNavigationDistrictArea';
import { DjplVesselAnnualInspectionItem } from '@app/core/models/gen/djplVesselAnnualInspectionItem';
import { DjplVesselAnnualInspectionItemService } from '@app/core/services/dwh/djplVesselAnnualInspectionItem.service';


@Component({
  selector: 'app-upt-detail',
  templateUrl: './upt-detail.component.html',
  styleUrl: './upt-detail.component.less'
})
export class UptDetailComponent implements OnInit, OnDestroy, AfterViewInit {
  destroyed$: Subject<void> = new Subject();

  upt: DjplSatuanKerja;
  ports: DjplPort[] = [];
  wilkers: DjplPort[] = [];
  wilkerCount: number = 0;
  stateVessel: DjplStateVessel[] = [];
  itemService: DjplVesselItemServiceCenter[] = [];
  disnavigationDistrictArea: DjplNavigationDistrictArea[] = [];
  vesselSafetyTools: DjplVesselAnnualInspectionItem[] = [];

  map: L.Map;
  leafletOptions: L.MapOptions = {
    preferCanvas: true,
    layers: [
      L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}.jpg', { attribution: 'Datin Hubla' })
    ],
    zoom: 10,
    center: L.latLng(-0.789275, 120), // point Indonesia
    maxZoom: 15,
    minZoom: 5,
    zoomControl: false
  };
  state: Params;

  @ViewChild(LeafletDirective) leafletDirective: LeafletDirective;
  isLoading: boolean = false;

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  isFirstLoading: boolean = true;
  defaultSort: string = '-id';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private djplSatuanKerjaService: DjplSatuanKerjaService,
    private djplPortService: DjplPortService,
    private djplStateVesselService: DjplStateVesselService,
    private djplVesselItemServiceCenterService: DjplVesselItemServiceCenterService,
    private djplNavigationDistrictAreaService: DjplNavigationDistrictAreaService,
    private djplVesselAnnualInspectionItemService: DjplVesselAnnualInspectionItemService,
  ) {
  }

  ngOnInit(): void {
    let uptId = this.route.snapshot.params['uptId'];
    uptId && this.fetchAll(uptId);

    this.state = { ...window.history.state };
  }

  fetchUptByCategory(category: string): void {
    this.djplSatuanKerjaService
      .getAsync(category)
      .subscribe(upt => {
        this.upt = upt;
      });
  }

  fetchUptByUpt(upt: string): void {
    this.djplSatuanKerjaService
      .getAsync(upt)
      .subscribe(upt => {
        this.upt = upt;
      });
  }

  fetchUptByAddress(address: string): void {
    this.djplSatuanKerjaService
      .getAsync(address)
      .subscribe(upt => {
        this.upt = upt;
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  ngAfterViewInit(): void {
    this.setupMap();
  }

  setupMap(): void {
    let map = this.leafletDirective.getMap();
    L.control.zoom({ position: 'topright' }).addTo(map);
    this.map = map;
  }

  onQueryParamsChange(params: NzTableQueryParams): void {
    if (this.isFirstLoading) {
      this.isFirstLoading = false;
      return;
    }

    this.query.page = params.pageIndex;
    this.query.perPage = params.pageSize;
    this.query.sort = getNzSortString(params) || this.defaultSort;

    let queryParams = {
      page: this.query.page,
      perPage: this.query.perPage,
      sort: this.query.sort,
    };
    this.router.navigate([], {
      queryParams: queryParams,
      queryParamsHandling: 'merge',
    });

    this.fetchAll(this.upt.id);
  }

  fetchAll(satuanKerjaId: string): void {
    let upt$ = this.fetchUpt$(satuanKerjaId);
    let ports$ = this.fetchPort$(satuanKerjaId);
    let wilkers$ = this.fetchWilker$(satuanKerjaId, this.query.page, this.query.perPage, this.query.sort);
    let wilkerCount$ = this.fetchWilkerCount$(satuanKerjaId);
    let stateVessel$ = this.fetchStateVessel$(satuanKerjaId);
    let itemService$ = this.fetchItemServiceCenter$();
    let disnavAreas$ = this.fetchDisnavAreas$(satuanKerjaId);
    let vesselSafetyTools$ = this.fetchVesselSafetyTools$();

    this.isLoading = true;
    forkJoin([upt$, ports$, stateVessel$, itemService$, wilkers$, wilkerCount$, disnavAreas$, vesselSafetyTools$])
      .subscribe(([upt, ports, stateVessel, itemService, wilkers, wilkerCount, disnavArea, vesselSafetyTools]) => {
        this.upt = upt;

        //set latlong bkkp -6.163098543700858, 106.83878618721822
        let bkkpUptCode = '606301';
        let bkkpCoordinates = { latitude: -6.163098543700858, longitude: 106.83878618721822 };
        if (upt.code === bkkpUptCode) {
          upt.latitude = bkkpCoordinates.latitude;
          upt.longitude = bkkpCoordinates.longitude;
        }

        this.ports = ports;
        this.wilkers = wilkers.filter(wilker => wilker.latitude !== null);
        console.log(this.wilkers)
        this.wilkerCount = wilkerCount
        console.log(this.wilkerCount)
        this.stateVessel = stateVessel;
        this.itemService = itemService;
        this.disnavigationDistrictArea = disnavArea;
        this.vesselSafetyTools = vesselSafetyTools;

        let allLayerGroup = L.featureGroup();

        let portLayerGroup = this.createPortMarker(this.ports);
        let uptMarker = this.createUptMarker(this.upt);
        let polygonLayers = this.createDisnavAreaPolygon(this.disnavigationDistrictArea);

        allLayerGroup.addLayer(portLayerGroup);
        allLayerGroup.addLayer(uptMarker);
        polygonLayers.forEach(polygon => allLayerGroup.addLayer(polygon));

        this.map.addLayer(allLayerGroup);
        this.map.setView([upt.latitude, upt.longitude], 12);
        this.map.fitBounds(allLayerGroup.getBounds().pad(0.5));
        this.isLoading = false;
      });
  }

  fetchUpt$(satuanKerjaId: string): Observable<DjplSatuanKerja> {
    return this.djplSatuanKerjaService.getAsync(satuanKerjaId);
  }

  fetchPort$(satuanKerjaId: string): Observable<DjplPort[]> {
    return this.djplPortService.getAllAsync({ satkerId: satuanKerjaId, isActive: true });
  }
  fetchWilker$(satuanKerjaId: string, page: number, perPage: number, sort: string): Observable<DjplPort[]> {
    return this.djplPortService.getAllAsync({ satkerId: satuanKerjaId, isActive: true, isWilker: true, page, perPage, sort });
  }
  fetchWilkerCount$(satuanKerjaId: string): Observable<number> {
    return this.djplPortService.countAsync({ satkerId: satuanKerjaId, isActive: true, isWilker: true });
  }
  fetchStateVessel$(satuanKerjaId: string): Observable<DjplStateVessel[]> {
    return this.djplStateVesselService.getAllAsync({ satuanKerjaId });
  }

  fetchItemServiceCenter$(): Observable<DjplVesselItemServiceCenter[]> {
    return this.djplVesselItemServiceCenterService.getAllAsync();
  }

  fetchDisnavAreas$(satuanKerjaId: string): Observable<DjplNavigationDistrictArea[]> {
    return this.djplNavigationDistrictAreaService.getAllAsync({ satuanKerjaId });
  }

  fetchVesselSafetyTools$(): Observable<DjplVesselAnnualInspectionItem[]> {
    return this.djplVesselAnnualInspectionItemService.getAllAsync();
  }

  createUptMarker(upt: DjplSatuanKerja): L.Marker {
    let coordinate = L.latLng(upt.latitude, upt.longitude);
    let marker = L.marker(coordinate, { icon: this.createUptIcon(upt) });
    marker.bindPopup(`<b>${upt.name}</b>`);
    return marker;
  }

  createPortMarker(ports: DjplPort[]): L.LayerGroup {
    let portLayerGroup = L.layerGroup();

    ports.forEach(port => {
      if (port.latitude !== null && port.longitude !== null) {
        let coordinate = L.latLng(port.latitude, port.longitude);
        let marker = L.marker(coordinate, { icon: this.createPortIcon(port) });
        marker.bindPopup(`<b>${port.name}</b>`);

        portLayerGroup.addLayer(marker);
      }
    });

    return portLayerGroup;
  }


  createUptIcon(upt: DjplSatuanKerja): L.DivIcon {
    let color = getUptColor(upt);
    let imageSrc = 'assets/images/maps/upt-icon-2x.png';

    let rgb = hexToRgb(color);
    let tintColor = new Color(rgb[0], rgb[1], rgb[2]);
    let solver = new Solver(tintColor);
    let result = solver.solve();
    result.filter = result.filter.replace("filter: ", "filter: brightness(1) saturate(1) contrast(1.1) ")

    return L.divIcon({
      className: 'upt-icon',
      html: `<img src="${imageSrc}" width="24" height="24" [style]="'${result.filter}'" />`,
      iconSize: [24, 24],
    });
  }

  createPortIcon(djplPort: DjplPort): L.DivIcon {
    let color = getPortColor(djplPort);
    let imageSrc = 'assets/images/maps/port-icon-2x.png';

    let rgb = hexToRgb(color);
    let tintColor = new Color(rgb[0], rgb[1], rgb[2]);
    let solver = new Solver(tintColor);
    let result = solver.solve();
    result.filter = result.filter.replace("filter: ", "filter: brightness(1) saturate(1) contrast(1.1) ")

    return L.divIcon({
      className: 'port-icon',
      html: `<img src="${imageSrc}" width="24" height="24" [style]="'${result.filter}'" />`,
      iconSize: [24, 24],
    });
  }
  createDisnavAreaPolygon(disnavAreas: DjplNavigationDistrictArea[]): L.Polygon[] {
    if (!disnavAreas || disnavAreas.length === 0) {
      return [];
    }

    let coordinates = disnavAreas.map((data) => data.areaCoordinates);

    let arrayCoordinates = coordinates.map(coord =>
      JSON.parse(coord).map((pair: [number, number]) => [pair[1], pair[0]])
    );

    let polygons = arrayCoordinates.map(coords => L.polygon(coords, { color: 'yellow' }));

    return polygons;
  }

  back(): void {
    let { navigationId, tab, ...state } = this.state;
    this.router.navigate(['/dashboard/map'], { queryParams: state });
  }

  navigateToDetail(wilkerId: string): void {
    const currentUrl = this.router.url;
    console.log(currentUrl);
    localStorage.setItem('previousRoute', currentUrl);

    this.router.navigate(['/dashboard/port', wilkerId, 'detail'], {
      queryParams: { tab: 'data', page: 1, perPage: 25, sort: '', queryType: 'list' },
    });
  }
}
