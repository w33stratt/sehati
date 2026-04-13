import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { KerjaKerukTask } from '@app/core/models/gen/kerjaKerukTask';
import { KerjaKerukListComponent } from '../kerja-keruk/kerja-keruk-list.component';
import { KerjaKerukFormComponent } from '../kerja-keruk/kerja-keruk-form.component';
import { KerjaKerukTaskListComponent } from '../kerja-keruk/kerja-keruk-task-list.component';
import { KerjaKerukChecklistFormComponent } from '../kerja-keruk/kerja-keruk-checklist-form.component';

export const routes: Routes = [
  { path: '', component: KerjaKerukListComponent },
  { path: 'create', component: KerjaKerukFormComponent },
  {
    path: 'assign-audit-date',
    data: { task: KerjaKerukTask.AssignAuditDate },
    component: KerjaKerukTaskListComponent,
  },
  {
    path: 'evaluator-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukTask.EvaluatorApproval },
        component: KerjaKerukTaskListComponent,
      },
      {
        path: ':permitId',
        data: { task: KerjaKerukTask.EvaluatorApproval },
        component: KerjaKerukFormComponent,
      },
      { path: ':permitId/checklist', component: KerjaKerukChecklistFormComponent },
    ],
  },
  {
    path: 'coordinator-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukTask.CoordinatorApproval },
        component: KerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaKerukChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kasubdit-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukTask.KasubditApproval },
        component: KerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaKerukChecklistFormComponent,
      },
    ],
  },
  {
    path: 'direktur-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukTask.DirekturApproval },
        component: KerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaKerukChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kabag-hukum-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukTask.KabagHukumApproval },
        component: KerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaKerukChecklistFormComponent,
      },
    ],
  },
  {
    path: 'sesdit-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukTask.SesditApproval },
        component: KerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaKerukChecklistFormComponent,
      },
    ],
  },
  {
    path: 'dirjen-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukTask.DirjenApproval },
        component: KerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaKerukChecklistFormComponent,
      },
    ],
  },
  { path: ':permitId', component: KerjaKerukFormComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class KerjaKerukRoutingModule {}
