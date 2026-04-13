import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { from, map, Observable, of, switchMap, take } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private _storage: Storage | null = null;

  constructor(private storage: Storage) {
  }

  getStorage(): Observable<Storage> {
    if (!this._storage)
      return from(this.storage.create());
    else
      return of(this._storage);
  }

  public get(key: string): Observable<any> {
    return this.getStorage()
      .pipe(
        switchMap(storage => from(storage.get(key))),
        take(1),
      );
  }

  public set(key: string, value: any) {
    this.getStorage()
      .pipe(take(1))
      .subscribe(storage => storage.set(key, value));
  }

  public remove(key: string) {
    this.getStorage()
      .pipe(take(1))
      .subscribe(storage => storage.remove(key));
  }
}