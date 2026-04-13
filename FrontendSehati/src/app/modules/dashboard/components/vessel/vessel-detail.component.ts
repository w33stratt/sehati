import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Color, hexToRgb, Solver } from '@app/core/helpers/color';
import { DjplSeafarer } from '@app/core/models/gen/djplSeafarer';
import { DjplVessel } from '@app/core/models/gen/djplVessel';
import { DjplVesselAis } from '@app/core/models/gen/djplVesselAis';
import { DjplVesselPortOfCall } from '@app/core/models/gen/djplVesselPortOfCall';
import { DjplSeafarerService } from '@app/core/services/dwh/djplSeafarer.service';
import { DjplVesselService } from '@app/core/services/dwh/djplVessel.service';
import { DjplVesselAisService } from '@app/core/services/dwh/djplVesselAis.service';
import { DjplVesselPortOfCallService } from '@app/core/services/dwh/djplVesselPortOfCall.service';
import { LeafletDirective } from '@asymmetrik/ngx-leaflet';
import L from 'leaflet';
import 'leaflet-polylinedecorator';
import { NzMarks } from 'ng-zorro-antd/slider';
import { debounceTime, ReplaySubject, Subject, takeUntil } from 'rxjs';
import { getVesselColor } from '../../configs/vessel.config';
import { fi } from 'date-fns/locale';
import { DjplVesselAnnualInspectionItem } from '@app/core/models/gen/djplVesselAnnualInspectionItem';
import { DjplVesselAnnualInspectionItemService } from '@app/core/services/dwh/djplVesselAnnualInspectionItem.service';

@Component({
  selector: 'app-vessel-detail',
  templateUrl: './vessel-detail.component.html',
  styleUrl: './vessel-detail.component.less',
})
export class VesselDetailComponent implements OnInit, OnDestroy, AfterViewInit {
  destroyed$: Subject<void> = new Subject();

  vessel: DjplVessel;
  vesselAises: DjplVesselAis[] = [];
  vesselPortOfCalls: DjplVesselPortOfCall[] = [];
  vesselSafetyTools: DjplVesselAnnualInspectionItem[] = [];
  seafarers: DjplSeafarer[] = [];

  map: L.Map;
  routeLayerGroup: L.FeatureGroup;
  iconLayerGroup: L.FeatureGroup;
  updateRoute$: ReplaySubject<number[] | number> = new ReplaySubject(1);

  leafletOptions: L.MapOptions = {
    preferCanvas: true,
    layers: [
      L.tileLayer(
        'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}.jpg',
        { attribution: 'Datin Hubla' },
      ),
    ],
    zoom: 8,
    center: L.latLng(-0.789275, 120), // point Indonesia
    maxZoom: 15,
    minZoom: 5,
    zoomControl: false,
  };

  sliderValue: number | number[] = [0, 24];
  vesselAisess: any[] = [
    { timestamp: '2024-12-16T01:00:00Z', latitude: 5.840152, longitude: 106.969555 },
    { timestamp: '2024-12-16T03:00:00Z', latitude: 3.627690, longitude: 107.082874 },
    { timestamp: '2024-12-16T04:00:00Z', latitude: 4.7184673, longitude: 109.548017 },
  ];

  state: Params;

  @ViewChild(LeafletDirective) leafletDirective: LeafletDirective;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private djplVesselService: DjplVesselService,
    private djplVesselAisService: DjplVesselAisService,
    private djplVesselPortOfCallService: DjplVesselPortOfCallService,
    private djplSeafarerService: DjplSeafarerService,
    private djplVesselAnnualInspectionItemService: DjplVesselAnnualInspectionItemService,
  ) {}

  ngOnInit(): void {
    let vesselName = this.route.snapshot.params['vesselName'];
    if (vesselName) {
      this.fetchVesselByName(vesselName);
      this.fetchVesselAisByName(vesselName);
    }

    this.updateRoute$.pipe(debounceTime(300), takeUntil(this.destroyed$)).subscribe((range) => {
      this.updateMapWithFilteredRoute(range as number[]);
    });

    this.state = { ...window.history.state };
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

  onSliderChange(range: number[] | number): void {
    this.sliderValue = range as number[];
    this.updateRoute$.next(range as number[]);
  }

  updateMapWithFilteredRoute(timeRange: number[]): void {
    if (this.routeLayerGroup) {
      this.map.removeLayer(this.routeLayerGroup);
      this.routeLayerGroup = null;
    }

    let routeLayerGroup = this.createRoute(this.vesselAisess, timeRange);
    this.routeLayerGroup = routeLayerGroup;
    this.map.addLayer(routeLayerGroup);

    const bounds = this.routeLayerGroup.getBounds();
    if (bounds.isValid()) {
      this.map.fitBounds(bounds.pad(0.5));
    }
  }

  fetchVesselByName(vesselName: string): void {
    this.djplVesselService
      .getByNameAsync(vesselName)
      .subscribe(vessel => {
        this.vessel = vessel;
        this.fetchSeafarersByVesselId(vessel);
        this.fetchVesselPortOfCall(vessel);
        this.fetchSafetyTools(vesselName);
        console.log('this vessel detail',vessel);
      });
  }

  fetchSafetyTools(vesselName: string): void {
    this.djplVesselAnnualInspectionItemService
      .getAllAsync({ vesselName: vesselName })
      .subscribe(items => {
        this.vesselSafetyTools = items;
      });
      console.log('this vessel safety tools', this.vesselSafetyTools);
  }
  
  fetchVesselAisByName(vesselName: string): void {
    this.djplVesselAisService.getAllAsync({ vesselName: vesselName }).subscribe((vesselAises) => {
      let sortedVesselAises = vesselAises.sort(
        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
      );
      this.vesselAises = sortedVesselAises;
      this.vesselAisess.forEach((vesselAis) => {
        vesselAis.subtypeName = sortedVesselAises[0].subtypeName;
        vesselAis.heading = sortedVesselAises[0].heading;
      })
      this.updateMapWithFilteredRoute([0, 24]);      
    });
  }

  fetchVesselPortOfCall(vessel: DjplVessel): void {
    vessel &&
      vessel.id &&
      this.djplVesselPortOfCallService
        .getAllAsync({ vesselId: vessel.id, sort: '-arrivalDate', page: 1, pageSize: 25 })
        .subscribe((portOfCalls) => {
          this.vesselPortOfCalls = portOfCalls;
        });
  }

  fetchSeafarersByVesselName(vessel: DjplVessel): void {
    vessel &&
      vessel.name &&
      this.djplSeafarerService
        .getAllAsync({ lastVesselName: vessel.name })
        .subscribe((seafarers) => {
          this.seafarers = seafarers;
        });
  }

  fetchSeafarersByVesselId(vessel: DjplVessel): void {
    vessel &&
      vessel.id &&
      this.djplSeafarerService.getAllAsync({ lastVesselId: vessel.id }).subscribe((seafarers) => {
        this.seafarers = seafarers;
      });
  }

  createVesselIcon(vesselAis: DjplVesselAis): L.DivIcon {
    let color = getVesselColor(vesselAis);
    console.log(color);
    let imageSrc = 'assets/images/maps/vessel-icon-2x.png';

    let rgb = hexToRgb(color);
    let tintColor = new Color(rgb[0], rgb[1], rgb[2]);
    let solver = new Solver(tintColor);
    let result = solver.solve();
    result.filter = result.filter.replace(
      'filter: ',
      'filter: brightness(0) saturate(1) contrast(1.1) ',
    );

    return L.divIcon({
      className: 'vessel-icon',
      html: `<img src="${imageSrc}" width="24" height="24" [style]="'transform:rotate(${vesselAis.heading}deg); ${result.filter}'" />`,
      iconSize: [24, 24],
    });
  }

  createRoute(vesselAises: DjplVesselAis[], timeRange: number[]): L.FeatureGroup {  
    let coordinates: L.LatLng[] = [];
    let markers: L.Marker[] = [];   

    for (let i = 0; i < vesselAises.length; i++) {
      let vesselAis = vesselAises[i];
      let coordinate = L.latLng(vesselAis.latitude, vesselAis.longitude);
      let marker = L.marker(coordinate, { icon: this.createVesselIcon(vesselAis) });
      markers.push(marker);
      coordinates.push(coordinate);
    }

    let filteredVesselAises = this.vesselAisess.filter((vesselAis) => {
      const timestamp = new Date(vesselAis.timestamp).getUTCHours();
      return timestamp >= timeRange[0] && timestamp <= timeRange[1];
    });

    let allRouteCoordinates = vesselAises.map((vesselAis) =>
      L.latLng(vesselAis.latitude, vesselAis.longitude),
    );
    let allRoutePolylineOptions: L.PolylineOptions = { color: 'gray', weight: 1, dashArray: '10 10' };
    let allRoutePolyline = new L.Polyline(allRouteCoordinates, allRoutePolylineOptions);
    this.setLineDecorator(allRoutePolyline, 'gray');

    let filteredRouteCoordinates = filteredVesselAises.map((vesselAis) =>
      L.latLng(vesselAis.latitude, vesselAis.longitude),
    );
    let filteredRoutePolylineOptions: L.PolylineOptions = { color: 'blue', weight: 3, dashArray: '5 5' };
    let filteredRoutePolyline = new L.Polyline(filteredRouteCoordinates, filteredRoutePolylineOptions);
    this.setLineDecorator(filteredRoutePolyline, 'blue');

    let layerGroup = L.featureGroup([allRoutePolyline, filteredRoutePolyline, ...markers]);
    return layerGroup;
  }

  setLineDecorator(polyline: L.Polyline, color: string): void {
    let decorator = L.polylineDecorator(polyline, {
      patterns: [
        {
          offset: 50,
          repeat: '30px',
          symbol: L.Symbol.arrowHead({
            pixelSize: 7,
            polygon: false,
            pathOptions: { color: color, stroke: true, weight: 5 },
          }),
        },
      ],
    });
    decorator.addTo(this.map);
  }

  back(): void {
    let { navigationId, tab, ...state } = this.state;
    this.router.navigate(['/dashboard/map'], { queryParams: state });
  }

  marks: NzMarks = {
    0: '00.00',
    1: '01.00',
    2: '02.00',
    3: '03.00',
    4: '04.00',
    5: '05.00',
    6: '06.00',
    7: '07.00',
    8: '08.00',
    9: '09.00',
    10: '10.00',
    11: '11.00',
    12: '12.00',
    13: '13.00',
    14: '14.00',
    15: '15.00',
    16: '16.00',
    17: '17.00',
    18: '18.00',
    19: '19.00',
    20: '20.00',
    21: '21.00',
    22: '22.00',
    23: '23.00',
  };
}
