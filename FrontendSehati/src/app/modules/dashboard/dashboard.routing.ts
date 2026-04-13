import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AutoLoginRoleGuard } from '@app/core/guards/auto-login-role.guard';
import { BasePageComponent } from "@app/shared/components/base-page/base-page.component";
import { MapDashboardComponent } from './components/map-dashboard/map-dashboard.component';
import { PortDetailComponent } from './components/port/port-detail/port-detail.component';
import { VesselDetailComponent } from './components/vessel/vessel-detail.component';
import { VesselListComponent } from './components/vessel/vessel-list.component';
import { PortListComponent } from './components/port/port-list.component';
import { SbnpListComponent } from './components/sbnp/sbnp-list.component';
import { UptListComponent } from './components/upt/upt-list.component';
import { DisnavListComponent } from './components/disnav/disnav-list.component';
import { SupersetDashboardComponent } from '../admin/components/superset-dashboard/superset-dashboard.component';
import { UptDetailComponent } from './components/upt/upt-detail.component';
import { TersusTuksDetailComponent } from './components/tersus-tuks/tersus-tuks-detail.component';

export const routes: Routes = [
  {
    path: '', canActivate: [AutoLoginRoleGuard], data: { roles: ['all'] }, children: [
      { path: '', pathMatch: 'full', redirectTo: 'map' },
      { path: 'map', component: MapDashboardComponent },
      { path: 'port/:portId/detail', component: PortDetailComponent },
      { path: 'vessel/:vesselName/detail', component: VesselDetailComponent },
      { path: 'upt/:uptId/detail', component: UptDetailComponent },
      { path: 'tersus-tuks/:tersusTuksId/detail', component: TersusTuksDetailComponent },
      { path: 'vessel-list', component: VesselListComponent },
      { path: 'port-list', component: PortListComponent },
      { path: 'sbnp-list', component: SbnpListComponent },
      { path: 'upt-list', component: UptListComponent},
      { path: 'disnav-list', component: DisnavListComponent},
      { path: 'data-port', component: SupersetDashboardComponent, data: { dashboardId: '04a17857-30d2-4b90-9b3a-b471993f2c9d'} },
      { path: 'data-vessel', component: SupersetDashboardComponent, data: { dashboardId: '4ce8e8dc-da5d-49c7-a6eb-48513fd280b5'} },
      { path: 'data-seafarer', component: SupersetDashboardComponent, data: { dashboardId: '8d602acb-4b68-4674-8913-f073e282c085'} },
      { path: 'data-employee', component: SupersetDashboardComponent, data: { dashboardId: '2a81debd-82ee-4ab2-bae6-2d2b5a5899dd'} },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule { }
