import { DjplTersusTuks } from "@app/core/models/gen/djplTersusTuks";
import L from "leaflet";
import * as PIXI from "pixi.js";

export interface DjplTersusConfig {
  id: number;
  type: string;
  label: string;
  color?: number;
}

export const tersusConfigs: DjplTersusConfig[] = [
  {
    "id": 1,
    "type": "tersus",
    "label": "TERSUS",
    "color": 0xFFA985
  },
]

export function getTersusSprite(tersus: DjplTersusTuks): PIXI.Sprite {
  let texture = PIXI.Texture.from('/assets/images/maps/tersus-icon-2x-border.png');
  return new PIXI.Sprite(texture);
}

export function getTersusColor(tersus: DjplTersusTuks): string {
  let color = tersusConfigs.find(config => config.type === tersus.type)?.color;
  return color ? `#${color.toString(16)}` : '#FFA985';  // Convert to hex string
}

export function createTersusSprite(tersus: DjplTersusTuks, project: L.LatLngToLayerPointFn, scale: number, scaleFactor: number): PIXI.Sprite {
  let coordinate = L.latLng(tersus.latitude, tersus.longitude);
  let marker = getTersusSprite(tersus);
  let markerCoordinate = project(coordinate);

  marker.interactive = true;
  marker.cursor = 'pointer';
  marker.x = markerCoordinate.x;
  marker.y = markerCoordinate.y;
  marker.anchor.set(0.5, 0.5);
  marker.scale.set(1 / (scale * scaleFactor));
  let color = getTersusColor(tersus);
  if (color)
    marker.tint = color;

  marker['tersus'] = tersus;
  return marker;
}