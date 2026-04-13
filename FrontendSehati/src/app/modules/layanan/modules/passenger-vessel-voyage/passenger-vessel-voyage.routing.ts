import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PassengerVesselVoyageFormComponent } from './components/form/passenger-vessel-voyage-form.component';
import { PassengerVesselVoyageListComponent } from './components/list/passenger-vessel-voyage-list.component';

export const routes: Routes = [
  { path: '', component: PassengerVesselVoyageListComponent },
  { path: 'create', component: PassengerVesselVoyageFormComponent },
  { path: ':id', component: PassengerVesselVoyageFormComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PassengerVesselVoyageRoutingModule { }
