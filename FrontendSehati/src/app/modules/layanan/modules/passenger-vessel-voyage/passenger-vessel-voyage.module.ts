import { NgModule } from '@angular/core';
import { SharedLayananModule } from '@app/modules/shared-layanan/shared-layanan.module';
import { SharedModule } from '@app/shared';
import { PassengerVesselVoyageRoutingModule } from './passenger-vessel-voyage.routing';
import { PassengerVesselVoyageFormComponent } from './components/form/passenger-vessel-voyage-form.component';
import { PassengerVesselVoyageListComponent } from './components/list/passenger-vessel-voyage-list.component';
import { PassengerVesselVoyageViewComponent } from './components/list/passenger-vessel-voyage-view.component';
import { PassengerVesselVoyageListFilterComponent } from './components/list/passenger-vessel-voyage-list-filter.component';
import { PassengerVesselVoyageTransitFormComponent } from './components/transits/form/passenger-vessel-voyage-transit-form.component';
import { PassengerVesselVoyageTransitListComponent } from './components/transits/list/passenger-vessel-voyage-transit-list.component';

@NgModule({
  declarations: [
    PassengerVesselVoyageFormComponent,
    PassengerVesselVoyageListComponent,
    PassengerVesselVoyageViewComponent,
    PassengerVesselVoyageListFilterComponent,

    PassengerVesselVoyageTransitFormComponent,
    PassengerVesselVoyageTransitListComponent
  ],
  imports: [
    SharedModule,
    SharedLayananModule,
    PassengerVesselVoyageRoutingModule,
  ],
  exports: [],
  providers: [],
})
export class PassengerVesselVoyage { }
