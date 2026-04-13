import { DjplPort } from "@app/core/models/gen/djplPort";
import * as PIXI from "pixi.js";
import L from "leaflet";

export interface DjplPortConfig {
  id: number;
  type: string;
  label: string;
  color?: number;
}

export const portConfigs: DjplPortConfig[] = [
  {
    "id": 1,
    "type": "umum",
    "label": "Umum",
    "color": 0xFFF8BD
  },
  // {
  //   "id": 2,
  //   "type": "TERSUS",
  //   "label": "TERSUS",
  //   "color": 0xA8E6CF
  // },
  // {
  //   "id": 3,
  //   "type": "TUKS",
  //   "label": "TUKS",
  //   "color": 0xE5C6F7
  // },
]

export function getPortSprite(port: DjplPort): PIXI.Sprite {
  let texture = PIXI.Texture.from('/assets/images/maps/port-icon-2x-border.png');
  return new PIXI.Sprite(texture);
}

export function getPortColor(port: DjplPort): string {
  return '#FFF8BD';
}

export function createPortSprite(port: DjplPort, project: L.LatLngToLayerPointFn, scale: number, scaleFactor: number): PIXI.Sprite {
  let coordinate = L.latLng(port.latitude, port.longitude);
  let marker = getPortSprite(port);
  let markerCoordinate = project(coordinate);

  marker.interactive = true;
  marker.cursor = 'pointer';
  marker.x = markerCoordinate.x;
  marker.y = markerCoordinate.y;
  marker.anchor.set(0.5, 0.5);
  marker.scale.set(1 / (scale * scaleFactor));
  let color = getPortColor(port);
  if (color)
    marker.tint = color;

  marker['port'] = port;
  return marker;
}