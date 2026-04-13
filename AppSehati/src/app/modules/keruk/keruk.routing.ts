import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { KerukDanReklamasiViewPage } from './keruk-dan-reklamasi/keruk-dan-reklamasi-view.page';
import { PerpanjanganKerjaReklamasiViewPage } from './perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-view.page';
import { PerpanjanganKerjaKerukViewPage } from './perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-view.page';
import { PerpanjanganKerjaKerukDanReklamasiViewPage } from './perpanjangan-keruk-dan-reklamasi/perpanjangan-kerja-keruk-dan-reklamasi-view.page';
import { KerjaKerukViewPage } from './kerja-keruk/kerja-keruk-view.page';
import { KerjaReklamasiViewPage } from './kerja-reklamasi/kerja-reklamasi-view.page';

const routes: Routes = [
  {
    path: 'keruk-dan-reklamasi', children: [
      {
        path: 'permit/:permitId', component: KerukDanReklamasiViewPage
      }
    ]
  },
  {
    path: 'perpanjangan-kerja-reklamasi', children: [
      {
        path: 'permit/:permitId', component: PerpanjanganKerjaReklamasiViewPage
      }
    ]
  },
  {
    path: 'perpanjangan-kerja-keruk', children: [
      {
        path: 'permit/:permitId', component: PerpanjanganKerjaKerukViewPage
      }
    ]
  },
  {
    path: 'perpanjangan-kerja-keruk-dan-reklamasi', children: [
      {
        path: 'permit/:permitId', component: PerpanjanganKerjaKerukDanReklamasiViewPage
      }
    ]
  },
  {
    path: 'kerjakeruk', children: [
      {
        path: 'permit/:permitId', component: KerjaKerukViewPage
      }
    ]
  },
  {
    path: 'kerjareklamasi', children: [
      {
        path: 'permit/:permitId', component: KerjaReklamasiViewPage
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class KerukRoutingModule { }
