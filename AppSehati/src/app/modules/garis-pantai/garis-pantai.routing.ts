import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PemanfaatanGarisPantaiViewPage } from './pemanfaatan/pemanfaatan-garis-pantai-view.page';

const routes: Routes = [
  {
    path: 'pemanfaatan', children: [
      {
        path: ':Id', component: PemanfaatanGarisPantaiViewPage
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GarisPantaiRoutingModule { }
