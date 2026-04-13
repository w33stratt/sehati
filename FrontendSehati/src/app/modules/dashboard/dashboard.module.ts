import { OverlayModule } from '@angular/cdk/overlay';
import { PortalModule } from '@angular/cdk/portal';
import { NgModule } from '@angular/core';
import { SharedModule } from "@app/shared";
import { LeafletModule } from '@asymmetrik/ngx-leaflet';
import { MapDashboardFilterComponent } from './components/map-dashboard-filter/map-dashboard-filter.component';
import { MapDashboardSearchComponent } from './components/map-dashboard-search/map-dashboard-search.component';
import { MapDashboardStatisticComponent } from "./components/map-dashboard-statistic/map-dashboard-statistic.component";
import { MapDashboardComponent } from './components/map-dashboard/map-dashboard.component';
import { PortDataTabComponent } from './components/port/port-detail/port-data-tab.component';
import { PortFacilityTabComponent } from './components/port/port-detail/port-facility-tab.component';
import { PortUptTabComponent } from './components/port/port-detail/port-upt-tab.component';
import { PortDetailComponent } from './components/port/port-detail/port-detail.component';
import { PortPopupComponent } from './components/port/port-popup.component';
import { VesselDetailComponent } from './components/vessel/vessel-detail.component';
import { VesselPopupComponent } from './components/vessel/vessel-popup.component';
import { DashboardRoutingModule } from './dashboard.routing';
import { TileLayerService } from './services/tile-layer.service';
import { PortTerminalDetailComponent } from './components/port/port-detail/port-terminal-detail.component';
import { MapDashboardMenuComponent } from './components/map-dashboard-menu/map-dashboard-menu.component';
import { VesselListComponent } from './components/vessel/vessel-list.component';
import { PortListComponent } from './components/port/port-list.component';
import { SbnpPopupComponent } from './components/sbnp/sbnp-popup.component';
import { SbnpListComponent } from './components/sbnp/sbnp-list.component';
import { UptPopupComponent } from './components/upt/upt-popup.component';
import { UptListComponent } from './components/upt/upt-list.component';
import { DisnavPopupComponent } from './components/disnav/disnav-popup.component';
import { DisnavListComponent } from './components/disnav/disnav-list.component';
import { LoaderSpinnerComponent } from './components/loader-spinner/loader-spinner.component';
import { UptDetailComponent } from './components/upt/upt-detail.component';
import { TersusTuksDetailComponent } from './components/tersus-tuks/tersus-tuks-detail.component';
import { TersusPopupComponent } from './components/tersus-tuks/tersus-popup.component';
import { TuksPopupComponent } from './components/tersus-tuks/tuks-popup.component';
import { PortMonitorTabComponent } from './components/port/port-detail/port-monitor-tab.component';
import VesselTabSafetyToolsComponent from './components/vessel/vessel-tab-safety-tools.component';
import { AdminModule } from '../admin/admin.module';

@NgModule({
  declarations: [  
    MapDashboardComponent,
    MapDashboardFilterComponent,
    MapDashboardStatisticComponent,
    MapDashboardMenuComponent,
    
    PortPopupComponent,    
    PortDetailComponent,
    PortDataTabComponent,
    PortFacilityTabComponent,
    PortUptTabComponent,
    PortTerminalDetailComponent,
    PortMonitorTabComponent,
    
    VesselDetailComponent,
    VesselPopupComponent,
    MapDashboardSearchComponent,
    VesselListComponent,
    PortListComponent,
    SbnpPopupComponent,
    SbnpListComponent,
    UptPopupComponent,
    UptListComponent,
    UptDetailComponent,
    DisnavPopupComponent,
    DisnavListComponent,
    TersusPopupComponent,
    TuksPopupComponent,
    TersusTuksDetailComponent,
    LoaderSpinnerComponent,
    VesselTabSafetyToolsComponent,
  ],
  imports: [
    LeafletModule,
    OverlayModule,
    PortalModule,
    SharedModule,
    DashboardRoutingModule,
    AdminModule
  ],
  exports: [],
  providers: [
    TileLayerService
  ]
})
export class DashboardModule { }
