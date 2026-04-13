import { DjplSatuanKerja } from "@app/core/models/gen/djplSatuanKerja";
import * as PIXI from "pixi.js";
import L from "leaflet";

export interface DjplUptConfig {
  id: number;
  category: string;
  label: string;
  color?: number;
}

export const uptConfigs: DjplUptConfig[] = [
  {
    "id": 1,
    "category": "KANTOR KESYAHBANDARAN DAN OTORITAS PELABUHAN",
    "label": "KSOP",
    "color": 0xe7c9f0
  },
  {
    "id": 2,
    "category": "KANTOR UNIT PENYELENGGARA PELABUHAN",
    "label": "UPP",
    "color": 0xFFA230
  },  
  {
    "id": 3,
    "category": "DISTRIK NAVIGASI",
    "label": "DISNAV",
    "color": 0xF4FF30
  },
  {
    "id": 4,
    "category": "PANGKALAN PENJAGAAN LAUT DAN PANTAI",
    "label": "PPLP",
    "color": 0x8CFF30
  },
  {
    "id": 5,
    "category": "BALAI TEKNOLOGI KESELAMATAN PELAYARAN",
    "label": "BTKP",
    "color": 0x3B30FF
  },
  {
    "id": 7,
    "category": "BALAI KESEHATAN KERJA PELAYARAN",
    "label": "BKKP",
    "color": 0xf07054
  },
  // {
  //   "id": 3,
  //   "category": "KANTOR OTORITAS PELABUHAN",
  //   "label": "OP",
  //   "color": 0x30F4FF
  // },
]

export function getUptSprite(upt: DjplSatuanKerja): PIXI.Sprite {
  let texture = PIXI.Texture.from('/assets/images/maps/upt-icon-2x.png');
  return new PIXI.Sprite(texture);
}

export function getUptColor(upt: DjplSatuanKerja): any {
  let color = uptConfigs.find(config => config.category === upt.category)?.color;
  return color ? `#${color.toString(16)}` : '#4CD964';  // Convert to hex string
}

export function  createUptSprite(upt: DjplSatuanKerja, project: L.LatLngToLayerPointFn, scale: number, scaleFactor: number): PIXI.Sprite {
  let coordinate = L.latLng(upt.latitude, upt.longitude);
  let marker = getUptSprite(upt);
  let markerCoordinate = project(coordinate);

  marker.interactive = true;
  marker.cursor = 'pointer';
  marker.x = markerCoordinate.x;
  marker.y = markerCoordinate.y;
  marker.anchor.set(0.5, 0.5);
  marker.scale.set(1 / (scale * scaleFactor));
  let color = getUptColor(upt);
  if (color)
    marker.tint = color;

  marker['upt'] = upt;
  return marker;
}