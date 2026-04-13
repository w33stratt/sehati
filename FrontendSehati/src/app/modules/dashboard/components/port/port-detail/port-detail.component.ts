import { Component, Input, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Color, hexToRgb, Solver } from '@app/core/helpers/color';
import { DjplPort } from '@app/core/models/gen/djplPort';
import { DjplPortAnchorage } from '@app/core/models/gen/djplPortAnchorage';
import { DjplPortAnchorageCoordinate } from '@app/core/models/gen/djplPortAnchorageCoordinate';
import { DjplPortArea } from '@app/core/models/gen/djplPortArea';
import { DjplPortBreakwater } from '@app/core/models/gen/djplPortBreakwater';
import { DjplPortBreakwaterCoordinate } from '@app/core/models/gen/djplPortBreakwaterCoordinate';
import { DjplPortChannel } from '@app/core/models/gen/djplPortChannel';
import { DjplPortDock } from '@app/core/models/gen/djplPortDock';
import { DjplPortEquipment } from '@app/core/models/gen/djplPortEquipment';
import { DjplPortShed } from '@app/core/models/gen/djplPortShed';
import { DjplPortTerminal } from '@app/core/models/gen/djplPortTerminal';
import { DjplPortYard } from '@app/core/models/gen/djplPortYard';
import { DjplSatuanKerja } from '@app/core/models/gen/djplSatuanKerja';
import { DjplPortService } from '@app/core/services/dwh/djplPort';
import { DjplPortAnchorageService } from '@app/core/services/dwh/djplPortAnchorage.service';
import { DjplPortAnchorageCoordinateService } from '@app/core/services/dwh/djplPortAnchorageCoordinate.service';
import { DjplPortAreaService } from '@app/core/services/dwh/djplPortArea.service';
import { DjplPortBreakwaterService } from '@app/core/services/dwh/djplPortBreakwater.service';
import { DjplPortBreakwaterCoordinateService } from '@app/core/services/dwh/djplPortBreakwaterCoordinate.service';
import { DjplPortChannelService } from '@app/core/services/dwh/djplPortChannel.service';
import { DjplPortDockService } from '@app/core/services/dwh/djplPortDock.service';
import { DjplPortEquipmentService } from '@app/core/services/dwh/djplPortEquipment.service';
import { DjplPortShedService } from '@app/core/services/dwh/djplPortShed.service';
import { DjplPortTerminalService } from '@app/core/services/dwh/djplPortTerminal.service';
import { DjplPortYardService } from '@app/core/services/dwh/djplPortYard.service';
import { DjplSatuanKerjaService } from '@app/core/services/dwh/djplSatuanKerja.service';
import { getPortColor } from '@app/modules/dashboard/configs/port.config';
import { LeafletDirective } from '@asymmetrik/ngx-leaflet';
import * as L from 'leaflet';
import { groupBy } from 'lodash-es';
import { NzTabChangeEvent } from 'ng-zorro-antd/tabs';
import { forkJoin, map, Observable, Subject } from 'rxjs';
import { Query } from '@app/core/models/query';

const WATER_WORK_AREA_TYPE = 'DLKr Perairan';
const LAND_WORK_AREA_TYPE = 'DLKr Darat';
const PORT_INTEREST_AREA_TYPE = 'DLKp';
const BREAKWATER_LINE = 'Breakwater';
const ANCHORAGE_AREA = 'Anchorage';
const TERMINAL_AREA = 'Terminal';

@Component({
  selector: 'app-port-detail',
  templateUrl: './port-detail.component.html',
  styleUrl: './port-detail.component.less'
})
export class PortDetailComponent implements OnInit, OnDestroy, AfterViewInit {
  destroyed$: Subject<void> = new Subject();

  @Input() portId: string;

  isLoading: boolean = false;
  satuanKerja: DjplSatuanKerja;
  port: DjplPort;
  terminals: DjplPortTerminal[] = [];
  terminalsCount: number = 0
  docks: DjplPortDock[] = [];
  yards: DjplPortYard[] = [];
  sheds: DjplPortShed[] = [];
  equipments: DjplPortEquipment[] = [];
  breakwaters: DjplPortBreakwater[] = [];
  breakwatersCount: number = 0
  breakwaterCoordinates: DjplPortBreakwaterCoordinate[] = [];
  anchorages: DjplPortAnchorage[] = [];
  anchoragesCount: number = 0
  anchorageCoordinates: DjplPortAnchorageCoordinate[] = [];
  channels: DjplPortChannel[] = [];
  channelsCount: number = 0

  areas: DjplPortArea[] = [];

  map: L.Map;
  leafletOptions: L.MapOptions = {
    preferCanvas: true,
    layers: [
      L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}.jpg', { attribution: 'Datin Hubla' })
    ],
    zoom: 8,
    center: L.latLng(-0.789275, 120),
    maxZoom: 15,
    minZoom: 5,
    zoomControl: false
  };

  state: Params;

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  @ViewChild(LeafletDirective) leafletDirective: LeafletDirective;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private djplSatuanKerja: DjplSatuanKerjaService,
    private djplPortService: DjplPortService,
    private djplPortTerminalService: DjplPortTerminalService,
    private djplPortDockService: DjplPortDockService,
    private djplPortShedService: DjplPortShedService,
    private djplPortYardService: DjplPortYardService,
    private djplPortAnchorageService: DjplPortAnchorageService,
    private djplPortAnchorageCoordinateService: DjplPortAnchorageCoordinateService,
    private djplPortBreakwaterService: DjplPortBreakwaterService,
    private djplPortBreakwaterCoordinateService: DjplPortBreakwaterCoordinateService,
    private djplPortChannelService: DjplPortChannelService,
    private djplPortEquipmentService: DjplPortEquipmentService,
    private djplPortAreaService: DjplPortAreaService,
  ) { }

  ngOnInit(): void {
    this.state = { ...window.history.state };
    this.portId = this.portId ?? this.route.snapshot.params['portId'];
    this.portId && this.fetchAll(this.portId);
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
    this.createLegend();
  }

  onQueryParamsChange(newQuery: { page: number; perPage: number; sort: string }): void {
    if (this.query.page !== newQuery.page || this.query.perPage !== newQuery.perPage) {
      this.query = { ...this.query, ...newQuery };
      if (this.portId) {
        this.fetchAll(this.portId);
      }
    } else {
      console.log('Pagination unchanged, skipping fetch');
    }
  }

  fetchAll(portId: string): void {
    let port$ = this.fetchPort$(portId);
    let terminals$ = this.fetchPortTerminals$(portId, this.query.page, this.query.perPage, this.query.sort);
    let terminalsCount$ = this.fetchPortTerminalsCount$(portId)
    let docks$ = this.fetchPortDocks$(portId);
    let yards$ = this.fetchPortYards$(portId);
    let sheds$ = this.fetchPortSheds$(portId);
    let equipments$ = this.fetchPortEquipments$(portId);
    let breakwaters$ = this.fetchPortBreakwaters$(portId, this.query.page, this.query.perPage, this.query.sort);
    let breakwatersCount$ = this.fetchPortBreakwatersCount$(portId);
    let breakwaterCoordinates$ = this.fetchPortBreakwaterCoordinates$(portId);
    let anchorages$ = this.fetchPortAnchorages$(portId, this.query.page, this.query.perPage, this.query.sort);
    let anchoragesCount$ = this.fetchPortAnchoragesCount$(portId);
    let anchorageCoordinates$ = this.fetchPortAnchorageCoordinates$(portId);
    let channels$ = this.fetchPortChannels$(portId, this.query.page, this.query.perPage, this.query.sort);
    let channelsCount$ = this.fetchPortChannelsCount$(portId);
    let areas$ = this.fetchPortAreas$(portId);

    this.isLoading = true;
    forkJoin([port$, terminals$, docks$, yards$, sheds$, equipments$, breakwaters$, breakwaterCoordinates$, anchorages$, anchorageCoordinates$, channels$, areas$, terminalsCount$, channelsCount$, anchoragesCount$, breakwatersCount$])
      .subscribe(([port, terminals, docks, yards, sheds, equipments, breakwaters, breakwaterCoordinates, anchorages, anchorageCoordinates, channels, areas, terminalsCount, channelsCount, anchoragesCount, breakwatersCount]) => {
        this.port = port;
        this.terminals = terminals;
        this.terminalsCount = terminalsCount;
        this.docks = docks;
        this.yards = yards;
        this.sheds = sheds;
        this.equipments = equipments;
        this.breakwaters = breakwaters;
        this.breakwatersCount = breakwatersCount;
        this.breakwaterCoordinates = breakwaterCoordinates;
        this.anchorages = anchorages;
        this.anchoragesCount = anchoragesCount;
        this.anchorageCoordinates = anchorageCoordinates;
        this.channels = channels;
        this.channelsCount = channelsCount;
        this.areas = areas;

        this.fetchSatuanKerja(port.satkerId);

        let allLayerGroup = L.featureGroup();

        let portMarker = this.createPortMarker(port);
        allLayerGroup.addLayer(portMarker);

        let groupedPortAreas = groupBy(areas, 'type');
        for (let type in groupedPortAreas) {
          let areas = groupedPortAreas[type];
          let line = this.createPortAreaLine(areas, type);
          line && allLayerGroup.addLayer(line);
        }

        let groupedBreakWaterCoordinates = groupBy(breakwaterCoordinates, 'portBreakwaterId');
        for (let portBreakwaterId in groupedBreakWaterCoordinates) {
          let breakWaterLine = this.createBreakwaterLine(groupedBreakWaterCoordinates[portBreakwaterId]);
          breakWaterLine && allLayerGroup.addLayer(breakWaterLine);
        }

        let groupedAnchorageAreas = groupBy(anchorageCoordinates, 'portAnchorageId');
        for (let portAnchorageId in groupedAnchorageAreas) {
          let anchorageAreaPolygon = this.createAnchorageAreaPolygon(groupedAnchorageAreas[portAnchorageId]);
          anchorageAreaPolygon && allLayerGroup.addLayer(anchorageAreaPolygon);
        }

        let terminalPolygons = this.createTerminalPolygons();
        let terminalGroup = L.featureGroup(terminalPolygons);
        allLayerGroup.addLayer(terminalGroup);

        this.map.addLayer(allLayerGroup);
        this.map.setView(portMarker.getLatLng(), 11);
        this.map.fitBounds(allLayerGroup.getBounds().pad(0.3));

        this.isLoading = false;
      });
  }

  fetchPort$(portId: string): Observable<DjplPort> {
    return this.djplPortService.getAsync(portId);
  }

  fetchPortTerminals$(portId: string, page: number, perPage: number, sort: string): Observable<DjplPort[]> {
    return this.djplPortTerminalService.getAllAsync({ portId, page, perPage, sort });
  }

  fetchPortTerminalsCount$(portId: string): Observable<number> {
    return this.djplPortTerminalService.countAsync({ portId });
  }

  fetchPortDocks$(portId: string): Observable<DjplPortDock[]> {
    return this.djplPortDockService.getAllAsync({ portId });
  }

  fetchPortSheds$(portId: string): Observable<DjplPortShed[]> {
    return this.djplPortShedService.getAllAsync({ portId });
  }

  fetchPortYards$(portId: string): Observable<DjplPortYard[]> {
    return this.djplPortYardService.getAllAsync({ portId });
  }

  fetchPortEquipments$(portId: string): Observable<DjplPortEquipment[]> {
    return this.djplPortEquipmentService.getAllAsync({ portId });
  }

  fetchPortBreakwaters$(portId: string, page: number, perPage: number, sort: string): Observable<DjplPortBreakwater[]> {
    return this.djplPortBreakwaterService.getAllAsync({ portId, page, perPage, sort });
  }

  fetchPortBreakwatersCount$(portId: string): Observable<number> {
    return this.djplPortBreakwaterService.countAsync({ portId });
  }

  fetchPortBreakwaterCoordinates$(portId: string): Observable<DjplPortBreakwaterCoordinate[]> {
    return this.djplPortBreakwaterCoordinateService.getAllAsync({ portId });
  }

  fetchPortAnchorages$(portId: string, page: number, perPage: number, sort: string): Observable<DjplPortAnchorage[]> {
    return this.djplPortAnchorageService.getAllAsync({ portId, page, perPage, sort });
  }

  fetchPortAnchoragesCount$(portId: string): Observable<number> {
    return this.djplPortAnchorageService.countAsync({ portId });
  }

  fetchPortAnchorageCoordinates$(portId: string): Observable<DjplPortAnchorageCoordinate[]> {
    return this.djplPortAnchorageCoordinateService.getAllAsync({ portId });
  }

  fetchPortChannels$(portId: string, page: number, perPage: number, sort: string): Observable<DjplPortChannel[]> {
    return this.djplPortChannelService.getAllAsync({ portId, page, perPage, sort });
  }
  fetchPortChannelsCount$(portId: string): Observable<number> {
    return this.djplPortChannelService.countAsync({ portId });
  }

  fetchSatuanKerja(satuanKerjaId: string): void {
    this.djplSatuanKerja.getAsync(satuanKerjaId, { isActive: true })
      .subscribe(satuanKerja => this.satuanKerja = satuanKerja);
  }

  fetchPortAreas$(portId: string): Observable<DjplPortArea[]> {
    return this.djplPortAreaService.getAllAsync({ portId });
  }

  createPortMarker(port: DjplPort): L.Marker {
    let coordinate = L.latLng(port.latitude, port.longitude);
    // let circle = L.circleMarker(coordinate, { radius: 4 });
    let marker = L.marker(coordinate, { icon: this.createPortIcon(port) });

    marker.bindPopup(`<b>${port.name}</b>`);
    return marker;
  }

  createPortAreaLine(areas: DjplPortArea[], type: string): L.Polyline {
    if (areas.length == 0)
      return null;

    let coordinates = areas
      .sort((a, b) => a.id - b.id) // TODO: SORT BY ORDER
      .map(area => L.latLng(area.latitude, area.longitude));

    let line = this.getLine(coordinates, type);
    return line;
  }

  createBreakwaterLine(breakwaterCoordinates: DjplPortBreakwaterCoordinate[]): L.Polyline {
    if (breakwaterCoordinates.length == 0)
      return null;

    let coordinates = breakwaterCoordinates
      .sort((a, b) => parseInt(a.order) - parseInt(b.order))
      .map(coordinate => L.latLng(coordinate.latitude, coordinate.longitude));

    let line = this.getLine(coordinates, BREAKWATER_LINE);
    return line;
  }

  createAnchorageAreaPolygon(anchorageCoordinates: DjplPortAnchorageCoordinate[]): L.Polygon {
    if (anchorageCoordinates.length == 0)
      return null;

    let coordinates = anchorageCoordinates
      .sort((a, b) => parseInt(a.order) - parseInt(b.order))
      .map(coordinate => L.latLng(coordinate.latitude, coordinate.longitude));

    let polygon = this.getPolygon(coordinates, ANCHORAGE_AREA);
    return polygon;
  }

  createTerminalPolygons(): L.Polygon[] {
    let terminalA = this.getPolygon([
      L.latLng(-6.10693, 106.892381),
      L.latLng(-6.097287, 106.892724),
      L.latLng(-6.097671, 106.905642),
      L.latLng(-6.107955, 106.905384),
      L.latLng(-6.10693, 106.892381),
    ], TERMINAL_AREA);

    let terminalB = this.getPolygon([
      L.latLng(-6.106482, 106.887896),
      L.latLng(-6.097052, 106.888218),
      L.latLng(-6.097201, 106.891007),
      L.latLng(-6.106653, 106.890793),
      L.latLng(-6.106482, 106.887896),
    ], TERMINAL_AREA);

    return [terminalA, terminalB];
  }

  getLine(coordinates: L.LatLng[], lineType: string): L.Polyline {
    let options: L.PolylineOptions;

    switch (lineType) {
      case WATER_WORK_AREA_TYPE:
        options = { color: 'purple', weight: 3, dashArray: '10, 10' };
        break;
      case LAND_WORK_AREA_TYPE:
        options = { color: 'red', weight: 3, dashArray: '10, 10' };
        break;
      case PORT_INTEREST_AREA_TYPE:
        options = { color: 'darkblue', weight: 3, dashArray: '10, 10' };
        break;
      case BREAKWATER_LINE:
        options = { color: 'orange', weight: 3, dashArray: '10, 10' };
        break;
      default:
        options = { color: 'red', weight: 3 };
    }

    let polyline = new L.Polyline(coordinates, options);
    return polyline;
  }

  getPolygon(coordinates: L.LatLng[], polygonType: string): L.Polygon {
    let options: L.PolylineOptions;

    switch (polygonType) {
      case ANCHORAGE_AREA:
        options = { color: 'green', fill: true, fillColor: 'green', fillOpacity: 0.5, weight: 2 };
        break;
      case TERMINAL_AREA:
        options = { color: 'gray', fill: true, fillColor: 'gray', fillOpacity: 0.4, weight: 2 };
        break;
      default:
        options = { color: 'gray', fill: true, fillColor: 'gray', fillOpacity: 0.5, weight: 2 };
    }

    let polygon = new L.Polygon(coordinates, options);
    return polygon;
  }

  onTabChange(event: NzTabChangeEvent): void {
    let { tab, fTab, terminalId } = this.route.snapshot.queryParams;
    if (tab === 'facilities' && (!fTab || !terminalId)) {
      fTab = fTab ?? 'terminal';
      terminalId = terminalId ?? this.terminals[0].id;
      setTimeout(() => this.router.navigate([], { queryParams: { fTab: fTab, terminalId: terminalId }, queryParamsHandling: 'merge' }), 200);
    }
  }

  createLegend(): void {
    let legend = new L.Control({ position: "bottomright" });
    legend.onAdd = function (map) {
      let div = L.DomUtil.create("div", "legend");
      div.innerHTML += `<i [style]="'background: darkblue'"></i><span>DLKP</span><br>`;
      div.innerHTML += `<i [style]="'background: purple'"></i><span>DLKr Perairan</span><br>`;
      div.innerHTML += `<i [style]="'background: red'"></i><span>DLKr Daratan</span><br>`;
      div.innerHTML += `<i [style]="'background: gray'"></i><span>Terminal</span><br>`;
      div.innerHTML += `<i [style]="'background: green'"></i><span>Zona Labuh</span><br>`;
      div.innerHTML += `<i [style]="'background: orange'"></i><span>Breakwater</span><br>`;
      return div;
    };
    legend.addTo(this.map);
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

  back(): void {
    const previousRoute = localStorage.getItem('previousRoute');
    console.log(previousRoute)
    if (previousRoute) {
      this.router.navigateByUrl(previousRoute);
    } else {
      let { navigationId, tab, ...state } = this.state;
      this.router.navigate(['/dashboard/map'], { queryParams: state });
    }
  }
}
