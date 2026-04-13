import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuttListComponent } from '../sutt/sutt-list.component';
import { SuttFormComponent } from '../sutt/sutt-form.component';
import { SuttTask } from '@app/core/models/gen/suttTask';
import { SuttTaskListComponent } from '../sutt/sutt-task-list.component';
import { SuttChecklistFormComponent } from '../sutt/sutt-checklist-form.component';

export const routes: Routes = [
  { path: '', component: SuttListComponent },
  { path: 'create', component: SuttFormComponent },
  {
    path: 'evaluator-approval',
    children: [
      {
        path: '',
        data: { task: SuttTask.EvaluatorApproval },
        component: SuttTaskListComponent,
      },
      { path: ':permitId/checklist', component: SuttChecklistFormComponent },
    ],
  },
  {
    path: 'coordinator-approval',
    children: [
      {
        path: '',
        data: { task: SuttTask.CoordinatorApproval },
        component: SuttTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: SuttChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kasubdit-approval',
    children: [
      {
        path: '',
        data: { task: SuttTask.KasubditApproval },
        component: SuttTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: SuttChecklistFormComponent,
      },
    ],
  },
  {
    path: 'direktur-approval',
    children: [
      {
        path: '',
        data: { task: SuttTask.DirekturApproval },
        component: SuttTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: SuttChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kabag-hukum-approval',
    children: [
      {
        path: '',
        data: { task: SuttTask.KabagHukumApproval },
        component: SuttTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: SuttChecklistFormComponent,
      },
    ],
  },
  {
    path: 'sesdit-approval',
    children: [
      {
        path: '',
        data: { task: SuttTask.SesditApproval },
        component: SuttTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: SuttChecklistFormComponent,
      },
    ],
  },
  {
    path: 'dirjen-approval',
    children: [
      {
        path: '',
        data: { task: SuttTask.DirjenApproval },
        component: SuttTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: SuttChecklistFormComponent,
      },
    ],
  },
  { path: ':permitId', component: SuttFormComponent },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SuttRoutingModule {}
