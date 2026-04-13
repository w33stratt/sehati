import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetailLayananPage } from './pages/detail-layanan.page';

const routes: Routes = [
  {
    path: 'detail-layanan',
    component: DetailLayananPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LayananPageRoutingModule {}
