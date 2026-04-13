import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PembangunanPerairanPbaViewPage } from './membangun-bangunan-instalasi-perairan/pembangunan-perairan-pba-view.page';
import { SalvagePbaViewPage } from './salvage/salvage-pba-view.page';
import { SuttViewPage } from './sutt/sutt-view.page';
import { PemanfaatanInstalasiPerairanViewPage } from './pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-view.page';
import { PembongkaranInstalasiPerairanViewPage } from './membongkar-bangunan/pembongkaran-instalasi-perairan-view.page';

export const routes: Routes = [
  {
    path: 'membangun-bangunan-instalasi-perairan', children: [
      {
        path: ':Id', component: PembangunanPerairanPbaViewPage
      }
    ]
  },
  {
    path: 'salvage', children: [
      {
        path: ':Id', component: SalvagePbaViewPage
      }
    ]
  },
  {
    path: 'sutt', children: [
      {
        path: 'permit/:permitId', component: SuttViewPage
      }
    ]
  },
  {
    path: 'pemanfaatan-instalasi-perairan', children: [
      {
        path: 'permit/:permitId', component: PemanfaatanInstalasiPerairanViewPage
      }
    ]
  },
  {
    path: 'pembongkaran-instalasi-perairan', children: [
      {
        path: 'permit/:permitId', component: PembongkaranInstalasiPerairanViewPage
      }
    ]
  },
]
@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class PBARoutingModule { }
