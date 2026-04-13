import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { TileLayerOption, tileLayerOptions } from '../configs/tile-server.config';

@Injectable({
  providedIn: 'root'
})
export class TileLayerService {
  defaultTileLayerId: number = 1;
  private tileLayerOptionSubject = new BehaviorSubject<TileLayerOption>(tileLayerOptions.get(1));
  tileLayerOption$ = this.tileLayerOptionSubject.asObservable();

  setTileLayer(id: number): void {
    let tileLayerOption = tileLayerOptions.get(id);
    this.tileLayerOptionSubject.next(tileLayerOption);
  }
}
