import * as PIXI from "pixi.js";
import L from "leaflet";
import { DjplTersusTuks } from "@app/core/models/gen/djplTersusTuks";

export interface DjplTuksConfig {
  id: number;
  type: string;
  label: string;
  color?: number;
}

export const tuksConfigs: DjplTuksConfig[] = [
  {
    "id": 1,
    "type": "tuks",
    "label": "TUKS",
    "color": 0xA9DFBF
  },
]

export function getTuksSprite(tuks: DjplTersusTuks): PIXI.Sprite {
  let texture = PIXI.Texture.from('/assets/images/maps/tuks-icon-2x-border.png');
  return new PIXI.Sprite(texture);
}

export function getTuksColor(tuks: DjplTersusTuks): string {
  let color = tuksConfigs.find(config => config.type === tuks.type)?.color;
  return color ? `#${color.toString(16)}` : '#A9DFBF';  // Convert to hex string
}

export function createTuksSprite(tuks: DjplTersusTuks, project: L.LatLngToLayerPointFn, scale: number, scaleFactor: number): PIXI.Sprite {
  let coordinate = L.latLng(tuks.latitude, tuks.longitude);
  let marker = getTuksSprite(tuks);
  let markerCoordinate = project(coordinate);

  marker.interactive = true;
  marker.cursor = 'pointer';
  marker.x = markerCoordinate.x;
  marker.y = markerCoordinate.y;
  marker.anchor.set(0.5, 0.5);
  marker.scale.set(1 / (scale * scaleFactor));
  let color = getTuksColor(tuks);
  if (color)
    marker.tint = color;

  marker['tuks'] = tuks;
  return marker;
}