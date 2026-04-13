import { DjplSbnp } from "@app/core/models/gen/djplSbnp";
import * as PIXI from "pixi.js";
import L from "leaflet";

export interface DjplSbnpConfig {
  id: number;
  type: string;
  label: string;
  // color: number;
  // icon: string;
  iconUrl?: string;
}

export const sbnpConfigs: DjplSbnpConfig[] = [
  {
    "id": 1,
    "type": "light buoy",
    "label": "Light Bouy",
    // "color": 0xC7E8F3,
    // "icon": "ng-zorro:lightBuoy",
    "iconUrl": "assets/images/maps/lightbuoy-icon.png"
  },
  {
    "id": 2,
    "type": "beacon",
    "label": "Beacon",
    // "color": 0xFFD700,
    // "icon": "ng-zorro:beacon",
    "iconUrl": "assets/images/maps/beacon-icon.png"
  },
  {
    "id": 3,
    "type": "beacon tower",
    "label": "Beacon Tower",
    // "color": 0x32CD32,
    // "icon": "ng-zorro:beaconTower",
    "iconUrl": "assets/images/maps/beacon-tower-icon.png"
  },
  {
    "id": 4,
    "type": "radio beacon",
    "label": "Radio Beacon",
    // "color": 0xFA7921,
    // "icon": "ng-zorro:radioBeacon",
    "iconUrl": "assets/images/maps/radio-beacon-icon.png"
  },
  {
    "id": 5,
    "type": "gps",
    "label": "GPS",
    // "color": 0xFA7921,
    // "icon": "ng-zorro:radioBeacon",
    "iconUrl": "assets/images/maps/gps-icon.png"
  },
  {
    "id": 6,
    "type": "dgps",
    "label": "DGPS",
    // "color": 0xFA7921,
    // "icon": "ng-zorro:radioBeacon",
    "iconUrl": "assets/images/maps/dgps-icon.png"
  },
  {
    "id": 7,
    "type": "radar surveillance",
    "label": "Radar Surveillance",
    // "color": 0xFA7921,
    // "icon": "ng-zorro:radioBeacon",
    "iconUrl": "assets/images/maps/radar-surveillance-icon.png"
  },
  {
    "id": 8,
    "type": "radar beacon",
    "label": "Radar Beacon",
    // "color": 0xFA7921,
    // "icon": "ng-zorro:radioBeacon",
    "iconUrl": "assets/images/maps/radar-beacon-icon.png"
  },
  {
    "id": 9,
    "type": "medium wave radar beacon",
    "label": "Medium Wave Radar Beacon",
    // "color": 0xFA7921,
    // "icon": "ng-zorro:radioBeacon",
    "iconUrl": "assets/images/maps/medium-wave-radar-beacon-icon.png"
  },
  {
    "id": 10,
    "type": "automatic identification system",
    "label": "Automatic Identification System",
    // "color": 0xFA7921,
    // "icon": "ng-zorro:radioBeacon",
    "iconUrl": "assets/images/maps/automatic-identification-system-icon.png"
  },
  {
    "id": 11,
    "type": "fog signal",
    "label": "Fog Signal",
    // "color": 0xFA7921,
    // "icon": "ng-zorro:radioBeacon",
    "iconUrl": "assets/images/maps/fog-signal-icon.png"
  },
  {
    "id": 12,
    "type": "whistle buoy",
    "label": "Whistle Buoy",
    // "color": 0xFA7921,
    // "icon": "ng-zorro:radioBeacon",
    "iconUrl": "assets/images/maps/whistle-buoy-icon.png"
  },
  {
    "id": 13,
    "type": "buoy",
    "label": "Buoy",
    // "color": 0xFA7921,
    // "icon": "ng-zorro:radioBeacon",
    "iconUrl": "assets/images/maps/buoy-icon.png"
  },
  {
    "id": 14,
    "type": "daymark",
    "label": "Daymark",
    // "color": 0xFA7921,
    // "icon": "ng-zorro:radioBeacon",
    "iconUrl": "assets/images/maps/daymark-icon.png"
  },
]

export function getSbnpSprite(sbnp: DjplSbnp): PIXI.Sprite {
  let iconUrl = sbnpConfigs.find(config => config.type === sbnp.type)?.iconUrl;    
  let texture = PIXI.Texture.from(iconUrl);
  return new PIXI.Sprite(texture);
}

export function getSbnpColor(sbnp: DjplSbnp): number {
  return 0xFFF8BD;
}

export function createSbnpSprite(sbnp: DjplSbnp, project: L.LatLngToLayerPointFn, scale: number, scaleFactor: number): PIXI.Sprite {
  let coordinate = L.latLng(sbnp.latitude, sbnp.longitude);
  let marker = getSbnpSprite(sbnp);
  let markerCoordinate = project(coordinate);

  marker.interactive = true;
  marker.cursor = 'pointer';
  marker.x = markerCoordinate.x;
  marker.y = markerCoordinate.y;
  marker.anchor.set(0.5, 0.5);
  marker.scale.set(1 / (scale * scaleFactor));
  // let color = getSbnpColor(sbnp);
  // if (color)
  //   marker.tint = color;

  marker['sbnp'] = sbnp;
  return marker;
}