import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PengembanganTuksViewPage } from './pengembangan/permit/pengembangan-tuks-view.page';
import { BeritaAcaraPerpanjanganPengoperasianTuksViewPage } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-view.page';
import { BeritaAcaraPerpanjanganPengembanganTuksViewPage } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-view.page';
import { PerpanjanganPengembanganTuksViewPage } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-view.page';
import { BeritaAcaraPenyesuaianTuksViewPage } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-view.page';
import { PenyesuaianTuksViewPage } from './penyesuaian/permit/penyesuaian-tuks-view.page';
import { TuksTemporaryViewPage } from './temporary/tuks-temporary-view.page';
import { PerpanjanganPengoperasianTuksViewPage } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-view.page';
import { BeritaAcaraPerpanjanganPembangunanTuksViewPage } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-view.page';
import { PerpanjanganPembangunanTuksViewPage } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-view.page';

const routes: Routes = [
  {
    path: 'pengembangan-tuks', children: [
      {
        path: 'permit/:permitId', component: PengembanganTuksViewPage
      }
    ]
  },
  {
    path: 'berita-acara-perpanjangan-pengoperasian-tuks', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPerpanjanganPengoperasianTuksViewPage
      }
    ]
  },
  {
    path: 'berita-acara-perpanjangan-pengembangan-tuks', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPerpanjanganPengembanganTuksViewPage
      }
    ]
  },
  {
    path: 'perpanjangan-pengembangan-tuks', children: [
      {
        path: 'permit/:permitId', component: PerpanjanganPengembanganTuksViewPage
      }
    ]
  },
  {
    path: 'berita-acara-penyesuaian-tuks', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPenyesuaianTuksViewPage
      }
    ]
  },
  {
    path: 'penyesuaian-tuks', children: [
      {
        path: 'permit/:permitId', component: PenyesuaianTuksViewPage
      }
    ]
  },
  {
    path: 'tuks-temporary', children: [
      {
        path: 'permit/:permitId', component: TuksTemporaryViewPage
      }
    ]
  },
  {
    path: 'perpanjangan-pengoperasian-tuks', children: [
      {
        path: 'permit/:permitId', component: PerpanjanganPengoperasianTuksViewPage
      }
    ]
  },
  {
    path: 'berita-acara-perpanjangan-pembangunan-tuks', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPerpanjanganPembangunanTuksViewPage
      }
    ]
  },
  {
    path: 'perpanjangan-pembangunan-tuks', children: [
      {
        path: 'permit/:permitId', component: PerpanjanganPembangunanTuksViewPage
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TuksRoutingModule { }
