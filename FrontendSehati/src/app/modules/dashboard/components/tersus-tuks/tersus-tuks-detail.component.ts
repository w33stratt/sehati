import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Params, Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import * as L from 'leaflet';
import { DjplTersusTuks } from '@app/core/models/gen/djplTersusTuks';
import { DjplTersusTuksService } from '@app/core/services/dwh/djplTersusTuks.service';
import { Color, hexToRgb, Solver } from '@app/core/helpers/color';
import { getTersusColor } from '../../configs/tersus.config';
import { getTuksColor } from '../../configs/tuks.config';
import { LeafletDirective } from '@asymmetrik/ngx-leaflet';


@Component({
  selector: 'app-tersus-tuks-detail',
  templateUrl: './tersus-tuks-detail.component.html',
  styleUrl: './tersus-tuks-detail.component.less'
})
export class TersusTuksDetailComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  @Input() tersusTuksId: string;

  tersusTuks: DjplTersusTuks;
  loadError = false;

  map: L.Map;
  leafletOptions: L.MapOptions = {
    preferCanvas: true,
    layers: [
      L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}.jpg', { attribution: 'Datin Hubla' })
    ],
    zoom: 8,
    center: L.latLng(-0.789275, 120), // point Indonesia
    maxZoom: 15,
    minZoom: 5,
    zoomControl: false
  };

  state: Params;
  @ViewChild(LeafletDirective) leafletDirective: LeafletDirective;
  isLoading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private djplTersusTuksService: DjplTersusTuksService
  ) {

  }

  ngOnInit(): void {
    // this.state = { ...window.history.state };
    // let tersusId = this.route.snapshot.params['tersusId'];
    // let tuksId = this.route.snapshot.params['tuksId'];
    this.tersusTuksId = this.route.snapshot.params['tersusTuksId'];
    this.tersusTuksId && this.fetchTersusTuks(this.tersusTuksId)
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

  fetchTersusTuks(tersusTuksId: string): void {
    this.isLoading = true;
    this.djplTersusTuksService
      .getAsync(tersusTuksId)
      .subscribe(tersusTuksId => {
        this.tersusTuks = tersusTuksId

        let allLayerGroup = L.featureGroup();

        let tersuTuks = this.createTersusTuksMarker(this.tersusTuks);
        allLayerGroup.addLayer(tersuTuks);

        this.map.addLayer(allLayerGroup);
        this.map.setView([this.tersusTuks.latitude, this.tersusTuks.longitude], 6);
        this.map.fitBounds(allLayerGroup.getBounds().pad(0.5));

        this.isLoading = false;
      });
  }

  back(): void {
    this.router.navigate(['/dashboard/map']);
  }

  createTersusTuksMarker(tersusTuks: DjplTersusTuks): L.Marker {
    let coordinate = L.latLng(tersusTuks.latitude, tersusTuks.longitude);
    let marker = L.marker(coordinate, { icon: this.createTersusTuksIcon(tersusTuks) });
    marker.bindPopup(`<b>${tersusTuks.name || 'N/A'}</b>`);
    return marker;
  }

  createTersusTuksIcon(djplTersusTuks: DjplTersusTuks): L.DivIcon {
    let color = djplTersusTuks.type === 'Tersus' ? getTersusColor(djplTersusTuks) : getTuksColor(djplTersusTuks);
    let imageSrc = djplTersusTuks.type === 'Tersus' ? 'assets/images/maps/tersus-icon-2x-border.png' : 'assets/images/maps/tuks-icon-2x-border.png';

    let rgb = hexToRgb(color);
    let tintColor = new Color(rgb[0], rgb[1], rgb[2]);
    let solver = new Solver(tintColor);
    let result = solver.solve();
    result.filter = result.filter.replace("filter: ", "filter: brightness(1) saturate(1) contrast(1.1) ")

    return L.divIcon({
      className: 'tersus-tuks-icon',
      html: `<img src="${imageSrc}" width="24" height="24" [style]="'${result.filter}'" />`,
      iconSize: [24, 24],
    });
  }

}
