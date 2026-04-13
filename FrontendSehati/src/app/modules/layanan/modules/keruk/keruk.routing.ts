import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'kerja-keruk',
    loadChildren: () =>
      import('./routes/kerja-keruk.routing').then((m) => m.KerjaKerukRoutingModule),
  },
  {
    path: 'kerja-reklamasi',
    loadChildren: () =>
      import('./routes/kerja-reklamasi.routing').then((m) => m.KerjaReklamasiRoutingModule),
  },
  {
    path: 'keruk-dan-reklamasi',
    loadChildren: () =>
      import('./routes/keruk-dan-reklamasi.routing').then((m) => m.KerukDanReklamasiRoutingModule),
  },
  {
    path: 'perpanjangan-kerja-keruk',
    loadChildren: () =>
      import('./routes/perpanjangan-kerja-keruk.routing').then(
        (m) => m.PerpanjanganKerjaKerukRoutingModule,
      ),
  },
  {
    path: 'perpanjangan-kerja-reklamasi',
    loadChildren: () =>
      import('./routes/perpanjangan-kerja-reklamasi.routing').then(
        (m) => m.PerpanjanganKerjaReklamasiRoutingModule,
      ),
  },
  {
    path: 'perpanjangan-keruk-dan-reklamasi',
    loadChildren: () =>
      import('./routes/perpanjangan-keruk-dan-reklamasi.routing').then(
        (m) => m.PerpanjanganKerukDanReklamasiRoutingModule,
      ),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class KerukRoutingModule {}
