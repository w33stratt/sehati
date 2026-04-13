import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RsoListComponent } from './components/rso-list/rso-list.component';
import { RsoFormComponent } from './components/rso-form/rso-form.component';
import { RsoChecklistFormComponent } from './components/rso-form/rso-checklist-form.component';
import { RsoTask } from '@app/core/models/gen/rsoTask';
import { RsoTaskListComponent } from './components/rso-list/rso-task-list.component';

export const routes: Routes = [
  { path: '', component: RsoListComponent },
  {
    path: 'assign-audit-date',
    data: { task: RsoTask.AssignAuditDate },
    component: RsoTaskListComponent,
  },
  {
    path: 'presentation-upload',
    data: { task: RsoTask.PresentationUpload },
    component: RsoTaskListComponent,
  },
  {
    path: 'evaluator-approval',
    data: { task: RsoTask.EvaluatorApproval },
    component: RsoTaskListComponent,
  },
  {
    path: 'coordinator-approval',
    data: { task: RsoTask.CoordinatorApproval },
    component: RsoTaskListComponent,
  },
  {
    path: 'kasubdit-approval',
    data: { task: RsoTask.KasubditApproval },
    component: RsoTaskListComponent,
  },
  {
    path: 'direktur-approval',
    data: { task: RsoTask.DirekturApproval },
    component: RsoTaskListComponent,
  },
  {
    path: 'kabag-hukum-approval',
    data: { task: RsoTask.KabagHukumApproval },
    component: RsoTaskListComponent,
  },
  {
    path: 'sesdit-approval',
    data: { task: RsoTask.SesditApproval },
    component: RsoTaskListComponent,
  },
  {
    path: 'dirjen-approval',
    data: { task: RsoTask.DirjenApproval },
    component: RsoTaskListComponent,
  },
  {
    path: 'create',
    component: RsoFormComponent,
  },
  { path: ':id', component: RsoFormComponent },
  { path: ':permitId/checklist', component: RsoChecklistFormComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RsoRoutingModule {}
