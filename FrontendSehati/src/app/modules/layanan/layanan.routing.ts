import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AutoLoginRoleGuard } from '@app/core/guards/auto-login-role.guard';
import { BasePageComponent } from "@app/shared/components/base-page/base-page.component";
import { HomeComponent } from './components/home/home.component';
import { MenuLayananCategoryComponent } from './components/menu-layanan/menu-layanan-category.component';
import { TaskListComponent } from './components/task/task-list.component';
import { LayananTaskListComponent } from './components/layanan-task/layanan-task-list.component';
import { SupersetDashboardComponent } from '../admin/components/superset-dashboard/superset-dashboard.component';
import { UnauthorizedComponent } from '@app/shared/components/unauthorized/unauthorized.component';

export const routes: Routes = [
  {
    path: '', component: BasePageComponent, canActivate: [AutoLoginRoleGuard], data: { roles: ['all'] }, children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'home', component: HomeComponent },
      { path: 'task', component: TaskListComponent },
      { path: 'process', component: LayananTaskListComponent }, 
      { path: 'menu', component: MenuLayananCategoryComponent },
      { path: 'tersus', loadChildren: () => import('./modules/tersus/tersus.module').then(m => m.TersusModule) },
      { path: 'siukak', loadChildren: () => import('./modules/siukak/siukak.module').then(m => m.SiukakModule) },
      { path: 'pba', loadChildren: () => import('./modules/pba/pba.module').then(m => m.PBAModule) },
      { path: 'keruk', loadChildren: () => import('./modules/keruk/keruk.module').then(m => m.KerukModule) },
      { path: 'garis-pantai', loadChildren: () => import('./modules/garis-pantai/garis-pantai.module').then(m => m.GarisPantaiModule) },
      { path: 'tuks', loadChildren: () => import('./modules/tuks/tuks.module').then(m => m.TuksModule) },
      { path: 'rso', loadChildren: () => import('./modules/rso/rso.module').then(m => m.RsoModule) },
      { path: 'eblanko', loadChildren: () => import('./modules/eblanko/eblanko.module').then(m => m.EblankoModule) },
      { path: 'passenger-vessel-voyage', loadChildren: () => import('./modules/passenger-vessel-voyage/passenger-vessel-voyage.module').then(m => m.PassengerVesselVoyage) },
      { path: 'data-service', component: SupersetDashboardComponent, data: { dashboardId: '455086b-adba-4ff5-8ad2-c65f14368afa'} },      
    ]
  },
  {
    path: '', component: BasePageComponent, children: [
      { path: 'unauthorized', component: UnauthorizedComponent },
    ]    
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LayananRoutingModule { }
