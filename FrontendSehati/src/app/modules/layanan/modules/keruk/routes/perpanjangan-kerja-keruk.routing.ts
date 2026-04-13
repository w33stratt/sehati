import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PerpanjanganKerjaKerukListComponent } from '../perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-list.component';
import { PerpanjanganKerjaKerukTask } from '@app/core/models/gen/perpanjanganKerjaKerukTask';
import { PerpanjanganKerjaKerukTaskListComponent } from '../perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-task-list.component';
import { PerpanjanganKerjaKerukChecklistFormComponent } from '../perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-checklist-form.component';
import { PerpanjanganKerjaKerukFormComponent } from '../perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-form.component';

export const routes: Routes = [
  { path: '', component: PerpanjanganKerjaKerukListComponent },
  {
    path: 'assign-audit-date',
    data: { task: PerpanjanganKerjaKerukTask.AssignAuditDate },
    component: PerpanjanganKerjaKerukTaskListComponent,
  },
  {
    path: 'evaluator-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukTask.EvaluatorApproval },
        component: PerpanjanganKerjaKerukTaskListComponent,
      },
      {
        path: ':permitId',
        data: {
          task: PerpanjanganKerjaKerukTask.EvaluatorApproval,
        },
        component: PerpanjanganKerjaKerukFormComponent,
      },
      { path: ':permitId/checklist', component: PerpanjanganKerjaKerukChecklistFormComponent },
    ],
  },
  {
    path: 'coordinator-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukTask.CoordinatorApproval },
        component: PerpanjanganKerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaKerukChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kasubdit-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukTask.KasubditApproval },
        component: PerpanjanganKerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaKerukChecklistFormComponent,
      },
    ],
  },
  {
    path: 'direktur-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukTask.DirekturApproval },
        component: PerpanjanganKerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaKerukChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kabag-hukum-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukTask.KabagHukumApproval },
        component: PerpanjanganKerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaKerukChecklistFormComponent,
      },
    ],
  },
  {
    path: 'sesdit-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukTask.SesditApproval },
        component: PerpanjanganKerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaKerukChecklistFormComponent,
      },
    ],
  },
  {
    path: 'dirjen-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukTask.DirjenApproval },
        component: PerpanjanganKerjaKerukTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaKerukChecklistFormComponent,
      },
    ],
  },
  {
    path: ':permitId',
    component: PerpanjanganKerjaKerukFormComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PerpanjanganKerjaKerukRoutingModule {}
