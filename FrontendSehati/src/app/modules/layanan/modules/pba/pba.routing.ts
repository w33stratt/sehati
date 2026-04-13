import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'salvage',
    loadChildren: () => import('./routes/salvage.routing').then((m) => m.SalvageRoutingModule),
  },
  {
    path: 'membangun-bangunan-instalasi-perairan',
    loadChildren: () =>
      import('./routes/membangun-bangunan-instalasi-perairan.routing').then(
        (m) => m.MembangunBangunanInstalasiPerairanRoutingModule,
      ),
  },
  {
    path: 'sutt',
    loadChildren: () => import('./routes/sutt.routing').then((m) => m.SuttRoutingModule),
  },
  {
    path: 'pemanfaatan-instalasi-perairan',
    loadChildren: () =>
      import('./routes/pemanfaatan-instalasi-perairan.routing').then(
        (m) => m.PemanfaatanInstalasiPerairanRoutingModule,
      ),
  },
  {
    path: 'pembongkaran-instalasi-perairan',
    loadChildren: () =>
      import('./routes/membongkar-bangunan.routing').then((m) => m.MembongkarBangunanRoutingModule),
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PBARoutingModule {}
