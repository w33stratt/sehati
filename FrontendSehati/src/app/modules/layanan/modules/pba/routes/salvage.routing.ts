import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SalvageListComponent } from '../salvage/salvage-list.component';
import { SalvageFormComponent } from '../salvage/salvage-form.component';
import { SalvageTask } from '@app/core/models/gen/salvageTask';
import { SalvageTaskListComponent } from '../salvage/salvage-task-list.component';
import { SalvageChecklistFormComponent } from '../salvage/salvage-checklist-form.component';

export const routes: Routes = [
  { path: '', component: SalvageListComponent },
  { path: 'create', component: SalvageFormComponent },
  {
    path: 'evaluator-approval',
    children: [
      {
        path: '',
        data: { task: SalvageTask.EvaluatorApproval },
        component: SalvageTaskListComponent,
      },
      { path: ':permitId/checklist', component: SalvageChecklistFormComponent },
    ],
  },
  {
    path: 'coordinator-approval',
    children: [
      {
        path: '',
        data: { task: SalvageTask.CoordinatorApproval },
        component: SalvageTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: SalvageChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kasubdit-approval',
    children: [
      {
        path: '',
        data: { task: SalvageTask.KasubditApproval },
        component: SalvageTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: SalvageChecklistFormComponent,
      },
    ],
  },
  {
    path: 'direktur-approval',
    children: [
      {
        path: '',
        data: { task: SalvageTask.DirekturApproval },
        component: SalvageTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: SalvageChecklistFormComponent,
      },
    ],
  },
  { path: ':permitId', component: SalvageFormComponent },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SalvageRoutingModule {}
