export interface TileLayerOption {
  id: number;
  name: string;
  url: string;
}

export const tileLayerOptions: Map<number, TileLayerOption> = new Map([
  [1, { id: 1, name: 'Esri', url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}.jpg'}],
  [2, { id: 2, name: 'OpenStreet Map', url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'}],
  [3, { id: 3, name: 'OpenTopo Map', url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png'}],  
]);
