import * as PIXI from "pixi.js";
import L from "leaflet";
import { DjplVesselAis } from "@app/core/models/gen/djplVesselAis";

export interface DjplVesselConfig {
  id: number;
  categoryName: string;
  categoryCode: number;
  name: string;
  subName: string;
  description: string;
  color?: number;
}

export const vesselConfigs: DjplVesselConfig[] = [
  {
    "id": 1,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "Tug/Towing",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0xFF30F4,
  },
  {
    "id": 2,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "KN KPLP",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0xFF308C,
  },
  {
    "id": 3,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "Unmatched",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0x30F4FF,
  },
  {
    "id": 4,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "Others",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0xF4FF30,
  },
  {
    "id": 5,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "Bulk Carrier",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0x8CFF30,
  },
  {
    "id": 6,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "Passenger",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0x308CFF,
  },
  {
    "id": 7,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "Non-Merchant",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0x3B30FF,
  },
  {
    "id": 8,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "Tanker",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0xFF3B30,
  },
  {
    "id": 9,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "Base Station",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0xFFA230,
  },
  {
    "id": 10,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "KRI",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0x30FF53,
  },
  {
    "id": 11,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "KN SARRRR",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0x654321,
  },
  {
    "id": 12,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "Container",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0x30FFE5,
  },
  {
    "id": 13,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "Fishing",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0x5856D6,
  },
  {
    "id": 14,
    "categoryName": "Kapal Nelayan",
    "categoryCode": 2,
    "name": "KN",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0xFE30FF,
  },
  {
    "id": 15,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "Dry Cargo",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0x9FFF30,
  },
  {
    "id": 16,
    "categoryName": "Kapal Laut",
    "categoryCode": 1,
    "name": "KN Kenavigasian",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0xFFCD30,
  },
  {
    "id": 17,
    "categoryName": "Kapal Pedalaman",
    "categoryCode": 3,
    "name": "SAR",
    "subName": "Sub Product 1",
    "description": "Description 1",
    "color": 0xFF8430,
  }
]

export function getVesselSprite(vesselAis: DjplVesselAis): PIXI.Sprite {
  let texture = PIXI.Texture.from('assets/images/maps/vessel-icon-2x.png');
  return new PIXI.Sprite(texture);
}

export function getVesselColor(vesselAis: DjplVesselAis): any {
  const color = vesselConfigs.find(vesselType => vesselType.name === vesselAis.subtypeName)?.color;
  return color ? `#${color.toString(16)}` : '#FFFFFF';  // Convert to hex string
}

export function  createVesselAisSprite(vesselAis: DjplVesselAis, project: L.LatLngToLayerPointFn, scale: number, scaleFactor: number): PIXI.Sprite {
  let coordinate = L.latLng(vesselAis.latitude, vesselAis.longitude);
  let marker = getVesselSprite(vesselAis);
  let markerCoordinate = project(coordinate);

  marker.interactive = true;
  marker.cursor = 'pointer';
  marker.x = markerCoordinate.x;
  marker.y = markerCoordinate.y;
  marker.anchor.set(0.5, 0.5);
  marker.scale.set(1 / (scale * scaleFactor));
  marker.angle = vesselAis.heading;
  let color = getVesselColor(vesselAis);
  if (color)
    marker.tint = color;

  marker['vesselAis'] = vesselAis;
  return marker;
}