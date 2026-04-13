import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SiukakViewPage } from './permit/siukak-view.page';

const routes: Routes = [
  {
    path: 'permit', children: [
      {
        path: ':permitId', component: SiukakViewPage
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SiukakRoutingModule { }
