import { Overlay, OverlayConfig } from '@angular/cdk/overlay';
import { CdkPortal } from '@angular/cdk/portal';
import { AfterViewInit, Component, ComponentRef, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { pixiSelfInstall } from '@app/core/helpers/pixi';
import { DjplPort } from '@app/core/models/gen/djplPort';
import { DjplSatuanKerja } from '@app/core/models/gen/djplSatuanKerja';
import { DjplVesselAis } from '@app/core/models/gen/djplVesselAis';
import { Query } from '@app/core/models/query';
import { DjplPortService } from '@app/core/services/dwh/djplPort';
import { DjplSatuanKerjaService } from '@app/core/services/dwh/djplSatuanKerja.service';
import { DjplVesselAisService } from '@app/core/services/dwh/djplVesselAis.service';
import { LeafletDirective } from '@asymmetrik/ngx-leaflet';
import L from 'leaflet';
import 'leaflet-pixi-overlay';
import * as PIXI from "pixi.js";
import { debounceTime, forkJoin, Observable, of, Subject, take, takeUntil } from 'rxjs';
import { MapDashboardType } from '../../configs/dashboard.config';
import { createPortSprite } from '../../configs/port.config';
import { tileLayerOptions } from '../../configs/tile-server.config';
import { createUptSprite } from '../../configs/upt.config';
import { createVesselAisSprite, getVesselColor } from '../../configs/vessel.config';
import { PopupService } from '../../services/popup.service';
import { TileLayerService } from '../../services/tile-layer.service';
import { PortPopupComponent } from '../port/port-popup.component';
import { UptPopupComponent } from '../upt/upt-popup.component';
import { VesselPopupComponent } from '../vessel/vessel-popup.component';
import { HttpClient } from '@angular/common/http';
import { DjplSbnp } from '@app/core/models/gen/djplSbnp';
import { SbnpPopupComponent } from '../sbnp/sbnp-popup.component';
import { DjplSbnpService } from '@app/core/services/dwh/djplSbnp.service';
import { createSbnpSprite } from '../../configs/sbnp.config';
import { createTersusSprite } from '../../configs/tersus.config';
import { DjplTersusTuksService } from '@app/core/services/dwh/djplTersusTuks.service';
import { DjplTersusTuks } from '@app/core/models/gen/djplTersusTuks';
import { createTuksSprite } from '../../configs/tuks.config';
import { TersusPopupComponent } from '../tersus-tuks/tersus-popup.component';
import { TuksPopupComponent } from '../tersus-tuks/tuks-popup.component';

@Component({
  selector: 'app-map-dashboard',
  templateUrl: './map-dashboard.component.html',
  styleUrls: ['./map-dashboard.component.less']
})
export class MapDashboardComponent implements OnInit, AfterViewInit {
  destroyed$: Subject<void> = new Subject();

  vesselColors: number[] = [];
  uniqueColors: number[] = [];

  query: Query = {}
  params: Params;
  defaultMapType: number = 1;
  isFirstLoading: boolean = true;
  isSearching: boolean = false;
  isLoading: boolean = false;

  vesselAises: DjplVesselAis[] = [];
  filteredVesselAises: DjplVesselAis[] = [];
  ports: DjplPort[] = [];
  filteredPorts: DjplPort[] = [];
  upts: DjplSatuanKerja[] = [];
  filteredUpts: DjplSatuanKerja[] = [];
  sbnps: DjplSbnp[] = [];
  filteredSbnps: DjplSbnp[] = [];
  tersuses: DjplTersusTuks[] = [];
  filteredTersuses: DjplTersusTuks[] = [];
  tukses: DjplTersusTuks[] = [];
  filteredTukses: DjplTersusTuks[] = [];

  currentOverlay: L.LeafletPixiOverlayDefinition;
  alkiLayer: L.LayerGroup;
  zeeLayer: L.GeoJSON;

  map: L.Map;
  portPopupRef: ComponentRef<PortPopupComponent>;
  tersusPopupRef: ComponentRef<TersusPopupComponent>;
  tuksPopupRef: ComponentRef<TuksPopupComponent>;
  vesselPopupRef: ComponentRef<VesselPopupComponent>;
  uptPopupRef: ComponentRef<UptPopupComponent>;
  sbnpPopupRef: ComponentRef<SbnpPopupComponent>;

  tileLayerOptions = tileLayerOptions;
  tileLayer: L.TileLayer;
  leafletOptions: L.MapOptions = {
    preferCanvas: true,
    layers: [],
    zoom: 5,
    center: L.latLng(-0.789275, 120), // point Indonesia
    maxZoom: 15,
    minZoom: 5,
    zoomControl: false
  };

  scaleFactor: number = 2.0;

  @ViewChild(CdkPortal) mapFilterPortal: CdkPortal;
  @ViewChild('mapDashboard') mapDashboardRef: ElementRef;
  @ViewChild(LeafletDirective) leafletDirective: LeafletDirective;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private overlay: Overlay,
    private popupService: PopupService,
    private tileLayerService: TileLayerService,
    private djplPortService: DjplPortService,
    private djplTersusTuksService: DjplTersusTuksService,
    private djplVesselAisService: DjplVesselAisService,
    private djplSatuanKerjaService: DjplSatuanKerjaService,
    private djplSbnpService: DjplSbnpService,
  ) {
  }

  ngOnInit(): void {
    this.patchPixi();
  }

  ngAfterViewInit(): void {
    this.setupMap();
    this.setupFilter();
    this.setQueryParamsListener();
  }

  setupFilter(): void {
    let map = document.querySelector("#map") as HTMLElement;
    let overlayConfig = new OverlayConfig({
      positionStrategy: this.overlay.position()
        .flexibleConnectedTo(map)
        .withPositions([
          {
            originX: "start",
            originY: "top",
            overlayX: "start",
            overlayY: "top"
          }
        ])
    })

    let overlayRef = this.overlay.create(overlayConfig);
    overlayRef.attach(this.mapFilterPortal);
  }

  setupMap(): void {
    let map = this.leafletDirective.getMap();
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    this.map = map;

    this.map.on('popupclose', (e: L.LeafletEvent) => {
      if (this.vesselPopupRef) {
        this.vesselPopupRef && this.vesselPopupRef.destroy();
        this.vesselPopupRef = null;
      }

      if (this.portPopupRef) {
        this.portPopupRef && this.portPopupRef.destroy();
        this.portPopupRef = null;
      }

      if (this.tersusPopupRef) {
        this.tersusPopupRef && this.tersusPopupRef.destroy();
        this.tersusPopupRef = null;
      }

      if (this.tuksPopupRef) {
        this.tuksPopupRef && this.tuksPopupRef.destroy();
        this.tuksPopupRef = null;
      }

      if (this.uptPopupRef) {
        this.uptPopupRef && this.uptPopupRef.destroy();
        this.uptPopupRef = null;
      }

      if (this.sbnpPopupRef) {
        this.sbnpPopupRef && this.sbnpPopupRef.destroy();
        this.sbnpPopupRef = null;
      }
    })

    this.map = map;
  }

  getOverlay(
    vesselAises: DjplVesselAis[],
    ports: DjplPort[],
    tersuses: DjplTersusTuks[],
    tukses: DjplTersusTuks[],
    upts: DjplSatuanKerja[],
    sbnps: DjplSbnp[] = []
  ): L.LeafletPixiOverlayDefinition {
    let pixiContainer = new PIXI.Container();
    let markers: PIXI.Sprite[] = [];

    let frame = null;
    let firstDraw = true;
    let prevZoom = null;

    let overlay = L.pixiOverlay((utils) => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = null;
      }

      const zoom = utils.getMap().getZoom();
      const container = utils.getContainer();
      const renderer = utils.getRenderer();
      const project = utils.latLngToLayerPoint;
      const scale = utils.getScale();

      if (firstDraw) {
        const boundary = new PIXI.EventBoundary(container);

        utils.getMap().on('click', (e) => {
          // not really nice but much better than before
          // good starting point for improvements
          const interaction = renderer.events;
          const pointerEvent = e.originalEvent;
          const pixiPoint = new PIXI.Point();
          // get global click position in pixiPoint:
          interaction.mapPositionToPoint(pixiPoint, pointerEvent.clientX, pointerEvent.clientY);
          // get what is below the click if any:
          const target = boundary.hitTest(pixiPoint.x, pixiPoint.y);
          if (target) {
            if (target['vesselAis']) {
              this.createVesselPopup(target['vesselAis']);
            }

            if (target['port']) {
              this.createPortPopup(target['port']);
            }

            if (target['tersus']) {
              this.createTersusPopup(target['tersus']);
            }

            if (target['tuks'] ) {
              this.createTuksPopup(target['tuks']);
            }

            if (target['upt']) {
              this.createUptPopup(target['upt']);
            }

            if (target['sbnp']) {
              this.createSbnpPopup(target['sbnp']);
            }
          }
        });

        vesselAises.forEach(vesselAis => {
          let marker = createVesselAisSprite(vesselAis, project, scale, this.scaleFactor);
          markers.push(marker);
          container.addChild(marker);
        });

        ports.forEach(port => {
          let marker = createPortSprite(port, project, scale, this.scaleFactor);
          markers.push(marker);
          container.addChild(marker);
        });

        tersuses.forEach(tersus => {
          let marker = createTersusSprite(tersus, project, scale, this.scaleFactor);
          markers.push(marker);
          container.addChild(marker);
        });

        tukses.forEach(tuks => {
          let marker = createTuksSprite(tuks, project, scale, this.scaleFactor);
          markers.push(marker);
          container.addChild(marker);
        });

        upts.forEach(upt => {
          let marker = createUptSprite(upt, project, scale, this.scaleFactor);
          markers.push(marker);
          container.addChild(marker);
        });

        sbnps.forEach(sbnp => {
          let marker = createSbnpSprite(sbnp, project, scale, this.scaleFactor);
          markers.push(marker);
          container.addChild(marker);
        });
      }

      if (firstDraw || prevZoom !== zoom) {
        for (let i = 0; i < markers.length; i++) {
          let marker = markers[i];
          marker['currentScale'] = marker.scale.x;
          marker['targetScale'] = 1 / (scale * this.scaleFactor);
          // this for set scale
        }
      }

      const duration = 100;
      let start = null;
      const animate = (timestamp: number) => {
        if (start === null) start = timestamp;
        const progress = timestamp - start;
        let lambda = progress / duration;
        if (lambda > 1) lambda = 1;
        lambda = lambda * (0.4 + lambda * (2.2 + lambda * -1.6));

        for (let i = 0; i < markers.length; i++) {
          let marker = markers[i];
          marker.scale.set(marker['currentScale'] + lambda * (marker['targetScale'] - marker['currentScale']));
        }

        renderer.render(container);
        if (progress < duration) {
          frame = requestAnimationFrame(animate);
        }
      };

      if (!firstDraw && prevZoom !== zoom) {
        start = null;
        frame = requestAnimationFrame(animate);
      }

      firstDraw = false;
      prevZoom = zoom;
      renderer.render(container);
    }, pixiContainer, { autoPreventDefault: false });
    
    return overlay;
  }

  renderOverlay(
    vesselAises: DjplVesselAis[] = [],
    ports: DjplPort[] = [],
    tersuses: DjplTersusTuks[] = [],
    tukses: DjplTersusTuks[] = [],
    upts: DjplSatuanKerja[] = [],
    sbnps: DjplSbnp[] = []
  ): void {
    if (this.currentOverlay) {
      this.currentOverlay.destroy();
      this.currentOverlay.removeFrom(this.map);
      this.map.off('click');
    }

    let overlay = this.getOverlay(vesselAises, ports, tersuses, tukses, upts, sbnps);
    this.currentOverlay = overlay;
    overlay.addTo(this.map);
    this.refreshMap();
  }

  fetchData(needFetch: MapDashboardType, query: Query) {
    let { subtypeNames, portTypes, tersusTypes, tuksTypes, ...fetchQuery } = query;

    let fetchVesselAis = (needFetch & MapDashboardType.Vessel) !== 0;
    let fetchPort = (needFetch & MapDashboardType.Port) !== 0;
    let fetchTersus = (needFetch & MapDashboardType.Tersus) !== 0;
    let fetchTuks = (needFetch & MapDashboardType.Tuks) !== 0;
    let fetchUpt = (needFetch & MapDashboardType.Upt) !== 0;
    let fetchSbnp = (needFetch & MapDashboardType.Sbnp) !== 0;

    let vesselAises$: Observable<DjplVesselAis[]> = fetchVesselAis ? this.fetchVesselAises$(fetchQuery) : of(this.vesselAises);
    let ports$: Observable<DjplPort[]> = fetchPort ? this.fetchPorts$(fetchQuery) : of(this.ports);
    let tersuses$: Observable<DjplTersusTuks[]> = fetchTersus ? this.fetchTersuses$(fetchQuery) : of(this.tersuses);    
    let tukses$: Observable<DjplTersusTuks[]> = fetchTuks ? this.fetchTukses$(fetchQuery) : of(this.tukses);
    let upts$: Observable<DjplSatuanKerja[]> = fetchUpt ? this.fetchUpts$(fetchQuery) : of(this.upts);
    let sbnps$: Observable<DjplSbnp[]> = fetchSbnp ? this.fetchSbnps$(fetchQuery) : of(this.sbnps);

    this.isLoading = true;
    forkJoin([vesselAises$, ports$, tersuses$, tukses$, upts$, sbnps$])
      .pipe(take(1))
      .subscribe(([vesselAises, ports, tersuses, tukses, upts, sbnps]) => {
        this.vesselAises = vesselAises;
        this.filteredVesselAises = this.filterVesselAis(vesselAises, query);

        this.ports = ports;
        this.filteredPorts = this.filterPort(ports, query);        

        this.tersuses = tersuses;
        this.filteredTersuses = this.filterTersus(tersuses, query);

        this.tukses = tukses;
        this.filteredTukses = this.filterTuks(tukses, query);          

        //set latlong bkkp -6.163098543700858, 106.83878618721822
        let bkkpUptCode = '606301';
        let bkkpCoordinates = { latitude: -6.163098543700858, longitude: 106.83878618721822 };

        upts = upts.map(upt => {
          if (upt.code === bkkpUptCode) {
            return { ...upt, ...bkkpCoordinates }; 
          }
          return upt;
        });

        this.upts = upts;
        this.filteredUpts = this.filterUpt(upts, query);

        this.sbnps = sbnps;
        this.filteredSbnps = this.filterSbnp(sbnps, query);        

        // Fetch and store all vessel colors
        this.vesselColors = this.filteredVesselAises.map(vesselAis => getVesselColor(vesselAis));
        // Get unique colors using Set
        this.uniqueColors = [...new Set(this.vesselColors)];

        this.renderOverlay(this.filteredVesselAises, this.filteredPorts, this.filteredTersuses, this.filteredTukses, this.filteredUpts, this.filteredSbnps);
        this.zoomOnSearch(query);
        this.isLoading = false;
      });
  }

  fetchVesselAises$(query: Query): Observable<DjplVesselAis[]> {
    return this.djplVesselAisService.getAllLatestByVessel(query);
  }

  fetchPorts$(query: Query): Observable<DjplPort[]> {
    return this.djplPortService.getAllAsync({ ...query, isActive: true });
  }

  fetchTersuses$(query: Query): Observable<DjplTersusTuks[]> {    
    return this.djplTersusTuksService.getAllAsync({ ...query, type: 'Tersus', isActive: true });
  }

  fetchTukses$(query: Query): Observable<DjplTersusTuks[]> {
    return this.djplTersusTuksService.getAllAsync({ ...query, type: 'TUKS', isActive: true });
  }

  fetchUpts$(query: Query): Observable<DjplSatuanKerja[]> {
    return this.djplSatuanKerjaService.getAllAsync({ ...query, isActive: true });
  }

  fetchSbnps$(query: Query): Observable<DjplSbnp[]> {
    return this.djplSbnpService.getAllAsync({ ...query });
  }

  filterVesselAis(vesselAises: DjplVesselAis[], query: Query): DjplVesselAis[] {
    let { showAll, subtypeNames, sVesselName, ...rest } = query;

    let showAllVessels = (showAll & MapDashboardType.Vessel) !== 0;
    let filterFunctions: ((data: DjplVesselAis) => boolean)[] = [];
    if (subtypeNames && subtypeNames.length > 0)
      filterFunctions.push(vesselAis => subtypeNames.includes(vesselAis.subtypeName));
    if (sVesselName)
      filterFunctions.push(vesselAis => vesselAis.vesselName.toLowerCase().includes(sVesselName.toLowerCase()));
    if (filterFunctions.length === 0 && !showAllVessels)
      filterFunctions.push(vesselAis => false);

    let filteredVesselAises = vesselAises.filter(vesselAis => filterFunctions.every(fn => fn(vesselAis)));
    return filteredVesselAises;
  }

  createVesselPopup(vesselAis: DjplVesselAis): void {
    let popupRef = this.popupService.renderPopupVessel(vesselAis);
    popupRef.instance.state = this.params;
    this.vesselPopupRef = popupRef;

    let popup: L.Popup = L.popup({
      autoPanPadding: L.point(50, 120),
      className: 'custom-popup-vessel',
      maxWidth: 250,
      maxHeight: 580,
    });
    popup.setLatLng(L.latLng(vesselAis.latitude, vesselAis.longitude));
    popup.setContent(popupRef.location.nativeElement);
    popup.update();
    popup.openOn(this.map);
  }

  filterPort(ports: DjplPort[], query: Query): DjplPort[] {
    let { showAll, portTypes, sPortId, ...rest } = query;

    let showAllPorts = (showAll & MapDashboardType.Port) !== 0;
    let filterFunctions: ((port: DjplPort) => boolean)[] = [];
    if (portTypes.includes('umum'))
      filterFunctions.push(port => true);
    if (sPortId)
      filterFunctions.push(port => port.id.toLowerCase().includes(sPortId.toLowerCase()));
    if (filterFunctions.length == 0 && !showAllPorts)
      filterFunctions.push(port => false);

    filterFunctions.push(port => Boolean(port.latitude) && Boolean(port.longitude));
    let filteredPorts = ports.filter(port => filterFunctions.every(fn => fn(port)));
    return filteredPorts;
  }

  createPortPopup(port: DjplPort): void {
    let popupRef = this.popupService.renderPopupPort(port);
    popupRef.instance.state = this.params;
    this.portPopupRef = popupRef;

    let popup: L.Popup = L.popup({
      autoPanPadding: L.point(50, 50),
      className: 'custom-popup-port',
      maxWidth: 250,
      maxHeight: 530,
    });
    popup.setLatLng(L.latLng(port.latitude, port.longitude));
    popup.setContent(popupRef.location.nativeElement);
    popup.update();
    popup.openOn(this.map);
  }

  filterTersus(tersuses: DjplTersusTuks[], query: Query): DjplTersusTuks[] {
    let { showAll, tersusTypes, sTersusId, ...rest } = query;

    let showAllTersuses = (showAll & MapDashboardType.Tersus) !== 0;
    let filterFunctions: ((tersus: DjplTersusTuks) => boolean)[] = [];  
    if (sTersusId)
      filterFunctions.push(tersus => tersus.id.toLowerCase().includes(sTersusId.toLowerCase()));
    if (filterFunctions.length == 0 && !showAllTersuses)
      filterFunctions.push(tersus => false);

    filterFunctions.push(tersus => Boolean(tersus.latitude) && Boolean(tersus.longitude));
    let filteredTersuses = tersuses.filter(tersus => filterFunctions.every(fn => fn(tersus)));
    return filteredTersuses;
  }

  createTersusPopup(tersus: DjplTersusTuks): void {
    let popupRef = this.popupService.renderPopupTersus(tersus);
    popupRef.instance.state = this.params;
    this.tersusPopupRef = popupRef;

    let popup: L.Popup = L.popup({
      autoPanPadding: L.point(50, 50),
      className: 'custom-popup-tersus',
      maxWidth: 250,
      maxHeight: 530,
    });
    popup.setLatLng(L.latLng(tersus.latitude, tersus.longitude));
    popup.setContent(popupRef.location.nativeElement);
    popup.update();
    popup.openOn(this.map);
  }

  filterTuks(tukses: DjplTersusTuks[], query: Query): DjplTersusTuks[] {
    let { showAll, tuksTypes, sTuksId, ...rest } = query;

    let showAllTersuses = (showAll & MapDashboardType.Tuks) !== 0;
    let filterFunctions: ((tuks: DjplTersusTuks) => boolean)[] = [];   
    if (sTuksId)
      filterFunctions.push(tuks => tuks.id.toLowerCase().includes(sTuksId.toLowerCase()));
    if (filterFunctions.length == 0 && !showAllTersuses)
      filterFunctions.push(tuks => false);

    filterFunctions.push(tuks => Boolean(tuks.latitude) && Boolean(tuks.longitude));
    let filteredTukses = tukses.filter(tuks => filterFunctions.every(fn => fn(tuks)));
    return filteredTukses;
  }

  createTuksPopup(tuks: DjplTersusTuks): void {
    let popupRef = this.popupService.renderPopupTuks(tuks);
    popupRef.instance.state = this.params;
    this.tuksPopupRef = popupRef;

    let popup: L.Popup = L.popup({
      autoPanPadding: L.point(50, 50),
      className: 'custom-popup-tuks',
      maxWidth: 250,
      maxHeight: 530,
    });
    popup.setLatLng(L.latLng(tuks.latitude, tuks.longitude));
    popup.setContent(popupRef.location.nativeElement);
    popup.update();
    popup.openOn(this.map);
  }

  filterUpt(upts: DjplSatuanKerja[], query: Query): DjplSatuanKerja[] {
    let { showAll, uptCategories, sUptId, ...rest } = query;
    let showAllUpts = (showAll & MapDashboardType.Upt) !== 0;
    let filterFunctions: ((upt: DjplSatuanKerja) => boolean)[] = [];
    if (uptCategories && uptCategories.length > 0)
      filterFunctions.push(upt => uptCategories.includes(upt.category));
    if (sUptId)
      filterFunctions.push(upt => upt.id.toLowerCase().includes(sUptId.toLowerCase()));
    if (filterFunctions.length == 0 && !showAllUpts)
      filterFunctions.push(upt => false);

    filterFunctions.push(upt => Boolean(upt.latitude) && Boolean(upt.longitude));
    let filteredUpts = upts.filter(upt => filterFunctions.every(fn => fn(upt)));
    return filteredUpts;
  }

  createUptPopup(upt: DjplSatuanKerja): void {
    let popupRef = this.popupService.renderPopupUpt(upt);
    popupRef.instance.state = this.params;
    this.uptPopupRef = popupRef;

    let popup: L.Popup = L.popup({
      autoPanPadding: L.point(50, 50),
      className: 'custom-popup-upt',
      maxWidth: 250,
      maxHeight: 530,
    });
    popup.setLatLng(L.latLng(upt.latitude, upt.longitude));
    popup.setContent(popupRef.location.nativeElement);
    popup.update();
    popup.openOn(this.map);
  }

  filterSbnp(sbnps: DjplSbnp[], query: Query): DjplSbnp[] {
    let { showAll, sbnpTypes, sSbnpId, ...rest } = query;

    let showAllSbnps = (showAll & MapDashboardType.Sbnp) !== 0;
    let filterFunctions: ((sbnp: DjplSbnp) => boolean)[] = [];
    if (sbnpTypes && sbnpTypes.length > 0)
      filterFunctions.push(sbnp => sbnpTypes.includes(sbnp.type));
    if (sSbnpId)
      filterFunctions.push(sbnp => sbnp.id.toLowerCase().includes(sSbnpId.toLowerCase()));
    if (filterFunctions.length == 0 && !showAllSbnps)
      filterFunctions.push(sbnp => false);

    filterFunctions.push(sbnp => Boolean(sbnp.latitude) && Boolean(sbnp.longitude));
    filterFunctions.push(sbnp => sbnp.type !== null);
    let filteredSbnps = sbnps.filter(sbnp => filterFunctions.every(fn => fn(sbnp)));
    return filteredSbnps;
  }

  createSbnpPopup(sbnp: DjplSbnp): void {
    let popupRef = this.popupService.renderPopupSbnp(sbnp);
    popupRef.instance.state = this.params;
    this.sbnpPopupRef = popupRef;

    let popup: L.Popup = L.popup({
      autoPanPadding: L.point(50, 50),
      className: 'custom-popup-sbnp',
      maxWidth: 250,
      maxHeight: 530,
    });
    popup.setLatLng(L.latLng(sbnp.latitude, sbnp.longitude));
    popup.setContent(popupRef.location.nativeElement);
    popup.update();
    popup.openOn(this.map);
  }

  showAlkiLayer(show: boolean): void {
    if (!show) {
      if (this.alkiLayer) {
        this.map.removeLayer(this.alkiLayer);
        this.alkiLayer = null;
      }
      return;
    }

    if (show && this.alkiLayer) {
      return;
    }

    let alkiI = this.getLine([
      L.latLng(-7.20, 104.22),
      L.latLng(-4.36, 107.80),
      L.latLng(0.36, 106.36),
      L.latLng(4.19, 107.74),
    ], 'alkiI');

    // cabang alki 1
    let alkiIA = this.getLine([
      L.latLng(0.36, 106.36),
      L.latLng(0.40, 104.11),
      L.latLng(7.45, 95.62),
    ], 'alkiIA');

    let alkiII = this.getLine([
      L.latLng(-9.733422, 115.496242),
      L.latLng(-8.779221, 115.728933),
      L.latLng(-5.0, 117.0),
      L.latLng(2.0, 120.0),
      L.latLng(5.0, 122.0),
    ], 'alkiII');

    let alkiIIIA = this.getLine([
      L.latLng(-10.059323, 121.854018),
      L.latLng(-8.437358, 125.355235),
      L.latLng(-4.304970, 126.388023),
      L.latLng(-2.296030, 124.194107),
      L.latLng(-1.892628, 123.926884),
      L.latLng(-1.659153, 123.916044),
      L.latLng(-0.163002, 124.971209),
      L.latLng(2.726411, 126.766615),
    ], 'alkiIIIA');

    // ALKI III B
    let alkiIIIB = this.getLine([
      L.latLng(-10.859650, 129.267852),
      L.latLng(-7.495545, 129.205736),
      L.latLng(-6.967475, 128.908171),
      L.latLng(-4.304970, 126.388023),
    ], 'alkiIIIB');

    // ALKI III C
    let alkiIIIC = this.getLine([
      L.latLng(-10.118681, 137.248055),
      L.latLng(-6.363286, 132.086379),
      L.latLng(-4.304970, 126.388023),
    ], 'alkiIIIC');

    this.alkiLayer = new L.LayerGroup([alkiI, alkiIA, alkiII, alkiIIIA, alkiIIIB, alkiIIIC]);
    this.map.addLayer(this.alkiLayer);
  }

  showZeeLayer(show: boolean): void {
    if (!show) {
      if (this.zeeLayer) {
        this.map.removeLayer(this.zeeLayer);
        this.zeeLayer = null;
      }      
      return;
    }

    if (show && this.zeeLayer) {
      return;
    }

    this.http
      .get('assets/data/zee.json')
      .subscribe((geoJsonData: any) => {
        this.zeeLayer = L.geoJSON(geoJsonData);
        this.map.addLayer(this.zeeLayer);
      });
  }

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(params => {
        let {
          mapType,
          showAll,
          subtypeNames,
          portTypes,
          tersusTypes,
          tuksTypes,
          uptCategories,
          sbnpTypes,
          sVesselName,
          sPortId,
          sTersusId,
          sTuksId,
          sUptId,
          sSbnpId,
          ...rest
        } = params;

        mapType = parseInt(mapType) || this.defaultMapType;
        if (this.query[mapType] != mapType) {
          let tileLayerUrl: string = tileLayerOptions.get(parseInt(mapType)).url;
          if (!this.tileLayer) {
            this.tileLayer = L.tileLayer(tileLayerUrl, { maxZoom: 18, attribution: 'Datin Hubla' });
            this.map.addLayer(this.tileLayer);
          } else {
            this.tileLayer.setUrl(tileLayerUrl)
          }

          this.tileLayerService.setTileLayer(parseInt(mapType));
        }

        let initialType = MapDashboardType.Vessel | MapDashboardType.Port;
        subtypeNames = subtypeNames || [];
        portTypes = portTypes || [];
        tersusTypes = tersusTypes || [];
        tuksTypes = tuksTypes || [];
        uptCategories = uptCategories || [];
        sbnpTypes = sbnpTypes || [];

        this.query = {
          mapType: parseInt(mapType),
          subtypeNames: subtypeNames,
          showAll: isNaN(parseInt(showAll)) ? initialType : parseInt(showAll),
          portTypes: portTypes,
          tersusTypes: tersusTypes,
          tuksTypes: tuksTypes,
          uptCategories: uptCategories,
          sbnpTypes: sbnpTypes,
          sVesselName: sVesselName,
          sPortId: sPortId,
          sTersusId: sTersusId,
          sTuksId: sTuksId,
          sUptId: sUptId,
          sSbnpId: sSbnpId,
          ...rest
        };

        let needFetch = MapDashboardType.None;
        let showAllVessels = (showAll & MapDashboardType.Vessel) !== 0;
        let showAllPorts = (showAll & MapDashboardType.Port) !== 0;
        let showAllTersuses = (showAll & MapDashboardType.Tersus) !== 0;
        let showAllTukses = (showAll & MapDashboardType.Tuks) !== 0;
        let showAllUpts = (showAll & MapDashboardType.Upt) !== 0;
        let showAllSbnps = (showAll & MapDashboardType.Sbnp) !== 0;
        let showAllAlki = (showAll & MapDashboardType.Alki) !== 0;
        let showAllZee = (showAll & MapDashboardType.Zee) !== 0;

        if (this.isFirstLoading) {
          this.isFirstLoading = false;
          needFetch = initialType;
        }

        if ((showAllVessels || subtypeNames.length > 0) && this.vesselAises.length === 0) {
          needFetch |= MapDashboardType.Vessel;
        }

        if ((showAllPorts || portTypes.length > 0) && this.ports.length === 0) {
          needFetch |= MapDashboardType.Port;
        }

        if ((showAllTersuses || tersusTypes.length > 0) && this.tersuses.length === 0) {
          needFetch |= MapDashboardType.Tersus;
        }

        if ((showAllTukses || tuksTypes.length > 0) && this.tukses.length === 0) {
          needFetch |= MapDashboardType.Tuks;
        }

        if ((showAllUpts || uptCategories.length > 0) && this.upts.length === 0) {
          needFetch |= MapDashboardType.Upt;
        }

        if ((showAllSbnps || sbnpTypes.length > 0) && this.sbnps.length === 0) {
          needFetch |= MapDashboardType.Sbnp;
        }

        this.showAlkiLayer(showAllAlki);
        this.showZeeLayer(showAllZee);
        this.fetchData(needFetch, this.query);
        this.params = params;
      });
  }

  onFilterChange(filter: any): void {
    let { vesselConfigs, portConfigs, tersusConfigs, tuksConfigs, uptConfigs, sbnpConfigs, ...queryParams } = filter;

    if (vesselConfigs) {
      queryParams.subtypeNames = vesselConfigs
        .filter((vt: { checked: boolean; }) => vt.checked)
        .map((vt: { name: string; }) => vt.name);
    }

    if (portConfigs) {
      queryParams.portTypes = portConfigs
        .filter((pt: { checked: boolean; }) => pt.checked)
        .map((pt: { type: string; }) => pt.type);
    }

    if (tersusConfigs) {
      queryParams.tersusTypes = tersusConfigs
        .filter((tt: { checked: boolean; }) => tt.checked)
        .map((tt: { type: string; }) => tt.type);
    }

    if (tuksConfigs) {
      queryParams.tuksTypes = tuksConfigs
        .filter((tt: { checked: boolean; }) => tt.checked)
        .map((tt: { type: string; }) => tt.type);
    }

    if (uptConfigs) {
      queryParams.uptCategories = uptConfigs
        .filter((ut: { checked: boolean; }) => ut.checked)
        .map((ut: { category: string; }) => ut.category);
    }

    if (sbnpConfigs) {
      queryParams.sbnpTypes = sbnpConfigs
        .filter((st: { checked: boolean; }) => st.checked)
        .map((st: { type: string; }) => st.type);
    }

    this.router.navigate([], { queryParams: queryParams, queryParamsHandling: 'merge' });
  }

  onSearch(query: Query): void {
    this.isSearching = true;
    this.router.navigate([], { queryParams: query, queryParamsHandling: 'merge' });
  }

  zoomOnSearch(query: Query): void {
    let { sVesselName, sPortId, sTersusId, sTuksId, sUptId, sSbnpId } = query;

    if (sVesselName) {
      let vesselAis = this.filteredVesselAises.find(vesselAis => vesselAis.vesselName.toLowerCase().includes(sVesselName.toLowerCase()));
      if (vesselAis) {
        setTimeout(() => this.map.setView(L.latLng(vesselAis.latitude, vesselAis.longitude), 8), 200);
      }
    }

    if (sPortId) {
      let port = this.filteredPorts.find(port => port.id.toLowerCase().includes(sPortId.toLowerCase()));
      if (port) {
        setTimeout(() => this.map.setView(L.latLng(port.latitude, port.longitude), 8), 200);
      }
    }

    if (sTersusId) {
      let tersus = this.filteredTersuses.find(tersus => tersus.id.toLowerCase().includes(sTersusId.toLowerCase()));
      if (tersus) {
        setTimeout(() => this.map.setView(L.latLng(tersus.latitude, tersus.longitude), 8), 200);
      }
    }

    if (sTuksId) {
      let tuks = this.filteredTukses.find(tuks => tuks.id.toLowerCase().includes(sTuksId.toLowerCase()));
      if (tuks) {
        setTimeout(() => this.map.setView(L.latLng(tuks.latitude, tuks.longitude), 8), 200);
      }
    }

    if (sUptId) {
      let upt = this.filteredUpts.find(upt => upt.id.toLowerCase().includes(sUptId.toLowerCase()));
      if (upt) {
        setTimeout(() => this.map.setView(L.latLng(upt.latitude, upt.longitude), 8), 200);
      }
    }

    if (sSbnpId) {
      let sbnp = this.filteredSbnps.find(sbnp => sbnp.id.toLowerCase().includes(sSbnpId.toLowerCase()));
      if (sbnp) {
        setTimeout(() => this.map.setView(L.latLng(sbnp.latitude, sbnp.longitude), 8), 200);
      }
    }

    this.isSearching = false;
  }

  refreshMap(): void {
    let oldCenterMap = this.map.getCenter();
    let newCenterMap = L.latLng(oldCenterMap.lat, oldCenterMap.lng + 0.1);
    setTimeout(() => this.map.setView(newCenterMap), 0);
    setTimeout(() => this.map.setView(oldCenterMap), 100);
  }

  onResetPosition(): void {
    this.map.setView(L.latLng(-0.789275, 120), 5);
  }

  patchPixi(): void {
    pixiSelfInstall();
  }

  getLine(coordinates: L.LatLng[], lineType: string): L.Polyline {
    let options: L.PolylineOptions;

    switch (lineType) {
      case 'alkiI':
        options = { color: 'purple', weight: 4, dashArray: '10, 10' };
        break;
      case 'alkiIA':
        options = { color: 'purple', weight: 4, dashArray: '10, 10' };
        break;
      case 'alkiII':
        options = { color: 'purple', weight: 4, dashArray: '10, 10' };
        break;
      case 'alkiIIIA':
        options = { color: 'purple', weight: 4, dashArray: '10, 10' };
        break;
      case 'alkiIIIB':
        options = { color: 'purple', weight: 4, dashArray: '10, 10' };
        break;
      case 'alkiIIIC':
        options = { color: 'purple', weight: 4, dashArray: '10, 10' };
        break
      default:
        options = { color: 'red', weight: 3 };
    }

    let polyline = new L.Polyline(coordinates, options);
    return polyline;
  }

  getPolygon(coordinates: L.LatLng[], polygonType: string): L.Polygon {
    let options: L.PolylineOptions;

    switch (polygonType) {
      case 'disnavA':
        options = { color: 'green', fill: true, fillColor: 'green', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavB':
        options = { color: 'blue', fill: true, fillColor: 'blue', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavC':
        options = { color: 'yellow', fill: true, fillColor: 'yellow', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavD':
        options = { color: 'red', fill: true, fillColor: 'red', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnav':
        options = { color: 'cyan', fill: true, fillColor: 'cyan', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavF':
        options = { color: 'magenta', fill: true, fillColor: 'magenta', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavG':
        options = { color: 'orange', fill: true, fillColor: 'orange', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavH':
        options = { color: 'purple', fill: true, fillColor: 'purple', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavI':
        options = { color: 'pink', fill: true, fillColor: 'pink', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavJ':
        options = { color: 'brown', fill: true, fillColor: 'brown', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavK':
        options = { color: 'gray', fill: true, fillColor: 'gray', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavL':
        options = { color: 'lime', fill: true, fillColor: 'lime', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavM':
        options = { color: 'olive', fill: true, fillColor: 'olive', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavN':
        options = { color: 'maroon', fill: true, fillColor: 'maroon', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavO':
        options = { color: 'navy', fill: true, fillColor: 'navy', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavP':
        options = { color: 'turquoise', fill: true, fillColor: 'turquoise', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavQ':
        options = { color: 'coral', fill: true, fillColor: 'coral', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavR':
        options = { color: 'indigo', fill: true, fillColor: 'indigo', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavS':
        options = { color: 'violet', fill: true, fillColor: 'violet', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavT':
        options = { color: 'salmon', fill: true, fillColor: 'salmon', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavU':
        options = { color: 'crimson', fill: true, fillColor: 'crimson', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavV':
        options = { color: 'lavender', fill: true, fillColor: 'lavender', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavW':
        options = { color: 'chartreuse', fill: true, fillColor: 'chartreuse', fillOpacity: 0.5, weight: 2 };
        break;
      case 'disnavX':
        options = { color: 'aquamarine', fill: true, fillColor: 'aquamarine', fillOpacity: 0.5, weight: 2 };
        break;
      case 'zonaLabuhB':
        options = { color: 'blue', fill: true, fillColor: 'blue', fillOpacity: 0.5, weight: 2 };
        break;
      case 'zonaLabuhC':
        options = { color: 'orange', fill: true, fillColor: 'orange', fillOpacity: 0.5, weight: 2 };
        break;
      case 'terminalA':
        options = { color: 'red', fill: true, fillColor: 'red', fillOpacity: 0.4, weight: 2 };
        break;
      case 'terminalB':
        options = { color: '#008937', fill: true, fillColor: '#008937', fillOpacity: 0.4, weight: 2 };
        break;
      default:
        options = { color: 'gray', fill: true, fillColor: 'gray', fillOpacity: 0.5, weight: 2 };
    }

    let polygon = new L.Polygon(coordinates, options);
    return polygon;
  }
}
