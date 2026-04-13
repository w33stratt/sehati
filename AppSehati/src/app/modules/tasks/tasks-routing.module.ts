import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TasksPage } from './tasks.page';
import { RoleGuard } from '@app/core/guards/role.guard';

const routes: Routes = [
  {
    path: '',
    component: TasksPage, 
    canActivate: [RoleGuard],
    data: { roles: ['all'] }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TasksPageRoutingModule {
  
}
