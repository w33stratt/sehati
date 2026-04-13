import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PembangunanTersusViewPage } from './pembangunan/permit/pembangunan-tersus-view.page';
import { PembangunanTersusListPage } from './pembangunan/permit/pembangunan-tersus-list.page';
import { PengembanganTersusViewPage } from './pengembangan/permit/pengembangan-tersus-view.page';
import { PengoperasianTersusViewPage } from './pengoperasian/permit/pengoperasian-tersus-view.page';
import { PenyesuaianTersusViewPage } from './penyesuaian/permit/penyesuaian-tersus-view.page';
import { BeritaAcaraPembangunanTersusViewPage } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-view.page';
import { BeritaAcaraPerpanjanganPengoprasianTersusViewPage } from './perpanjangan/pengoprasian/berita-acara/berita-acara-perpanjangan-pengoprasian-tersus-view.page';
import { PerpanjanganPengoprasianTersusViewPage } from './perpanjangan/pengoprasian/permit/perpanjangan-pengoprasian-tersus-view.page';
// import { BeritaAcaraPerpanjanganPembangunanTersusViewPage } from './perpanjangan/pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-view.page';
// import { PerpanjanganPembangunanTersusViewPage } from './perpanjangan/pembangunan/permit/perpanjangan-pembangunan-tersus-view.page';
import { BeritaAcaraPengembanganTersusViewPage } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-view.page';
import { BeritaAcaraPengoperasianTersusViewPage } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-view.page';
import { BeritaAcaraPenyesuaianTersusViewPage } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-view.page';
import { BeritaAcaraPerpanjanganPembangunanTersusViewPage } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-view.page';
import { PerpanjanganPembangunanTersusViewPage } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-view.page';
import { BeritaAcaraPerpanjanganPengembanganTersusViewPage } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-view.page';
import { PerpanjanganPengembanganTersusViewPage } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-view.page';
import { BeritaAcaraPerpanjanganPengoperasianTersusViewPage } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-view.page';
import { PerpanjanganPengoperasianTersusViewPage } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-view.page';

const routes: Routes = [
  {
    path: 'pembangunan', children: [
      {
        path: 'permit/:permitId', component: PembangunanTersusViewPage
      }
    ]
  },
  {
    path: 'pengembangan', children: [
      {
        path: 'permit/:permitId', component: PengembanganTersusViewPage
      }
    ]
  },
  {
    path: 'pengoperasian', children: [
      {
        path: 'permit/:permitId', component: PengoperasianTersusViewPage
      }
    ]
  },
  {
    path: 'penyesuaian', children: [
      {
        path: 'permit/:permitId', component: PenyesuaianTersusViewPage
      }
    ]
  },
  {
    path: 'berita-acara-pembangunan', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPembangunanTersusViewPage
      }
    ]
  },
  {
    path: '',
    component: PembangunanTersusListPage
  },
  {
    path: 'pengembangan', children: [
      {
        path: 'permit', children: [
          {
            path: ':tersusId/:permitId',
            component: PengembanganTersusViewPage
          }
        ]
      }
    ]
  },
  // {
  //   path: 'perpanjangan', children: [
  //     {
  //       path: 'pengoprasian', children: [
  //         {
  //           path: 'berita-acara', children: [
  //             {
  //               path: ':beritaAcaraId',
  //               component: BeritaAcaraPerpanjanganPengoprasianTersusViewPage
  //             }
  //           ]
  //         },
  //         {
  //           path: 'permit', children: [
  //             {
  //               path: ':permitId',
  //               component: PerpanjanganPengoprasianTersusViewPage,
  //             }
  //           ]
  //         }
  //       ]
  //     },
  //     {
  //       path: 'pembangunan', children: [
  //         {
  //           path: 'berita-acara', children: [
  //             {
  //               path: ':beritaAcaraId',
  //               component: BeritaAcaraPerpanjanganPembangunanTersusViewPage
  //             }
  //           ]
  //         },
  //         {
  //           path: 'permit', children: [
  //             {
  //               path: ':permitId',
  //               component: PerpanjanganPembangunanTersusViewPage,
  //             }
  //           ]
  //         }
  //       ]
  //     },
  //     {
  //       path: 'berita-acara-pengembangan', children: [
  //         {
  //           path: 'ba/:baId', component: BeritaAcaraPengembanganTersusViewPage
  //         }
  //       ]
  //     },]
  // },
  {
    path: 'berita-acara-pengembangan', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPengembanganTersusViewPage
      }
    ]
  },
  {
    path: 'berita-acara-pengoperasian', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPengoperasianTersusViewPage
      }
    ]
  },
  {
    path: 'berita-acara-penyesuaian', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPenyesuaianTersusViewPage
      }
    ]
  },
  {
    path: 'berita-acara-perpanjangan-pembangunan', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPerpanjanganPembangunanTersusViewPage
      }
    ]
  },
  {
    path: 'perpanjangan-pembangunan', children: [
      {
        path: 'permit/:permitId', component: PerpanjanganPembangunanTersusViewPage
      }
    ]
  },
  {
    path: 'berita-acara-perpanjangan-pengembangan', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPerpanjanganPengembanganTersusViewPage
      }
    ]
  },
  {
    path: 'perpanjangan-pengembangan', children: [
      {
        path: 'permit/:permitId', component: PerpanjanganPengembanganTersusViewPage
      }
    ]
  },
  {
    path: 'berita-acara-perpanjangan-pengoperasian', children: [
      {
        path: 'ba/:baId', component: BeritaAcaraPerpanjanganPengoperasianTersusViewPage
      }
    ]
  },
  {
    path: 'perpanjangan-pengoperasian', children: [
      {
        path: 'permit/:permitId', component: PerpanjanganPengoperasianTersusViewPage
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TersusRoutingModule { }
