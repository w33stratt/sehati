import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RsoViewPage } from './rso-view.page';

const routes: Routes = [
  {
    path: 'rso', children: [
      {
        path: ':Id', component: RsoViewPage
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RsoRoutingModule { }
