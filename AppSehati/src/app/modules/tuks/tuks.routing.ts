import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BeritaAcaraPembangunanTuksViewPage } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-view.page';
import { PembangunanTuksViewPage } from './pembangunan/permit/pembangunan-tuks-view.page';
import { BeritaAcaraPengoperasianTuksViewPage } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-view.page';
import { PengoperasianTuksViewPage } from './pengoperasian/permit/pengoperasian-tuks-view.page';
import { BeritaAcaraPengembanganTuksViewPage } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-view.page';
const routes: Routes = [
  {
    path: 'berita-acara-pembangunan', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPembangunanTuksViewPage
      }
    ]
  },
  {
    path: 'pembangunan', children: [
      {
        path: 'permit/:permitId', component: PembangunanTuksViewPage
      }
    ]
  },
  {
    path: 'berita-acara-pengoperasian', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPengoperasianTuksViewPage
      }
    ]
  },
  {
    path: 'pengoperasian', children: [
      {
        path: 'permit/:permitId', component: PengoperasianTuksViewPage
      }
    ]
  },
  {
    path: 'berita-acara-pengembangan', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPengembanganTuksViewPage
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TuksRoutingModule { }
