import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PerpanjanganKerjaReklamasiListComponent } from '../perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-list.component';
import { PerpanjanganKerjaReklamasiTask } from '@app/core/models/gen/perpanjanganKerjaReklamasiTask';
import { PerpanjanganKerjaReklamasiTaskListComponent } from '../perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-task-list.component';
import { PerpanjanganKerjaReklamasiFormComponent } from '../perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-form.component';
import { PerpanjanganKerjaReklamasiChecklistFormComponent } from '../perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-checklist-form.component';

export const routes: Routes = [
  { path: '', component: PerpanjanganKerjaReklamasiListComponent },
  {
    path: 'assign-audit-date',
    data: { task: PerpanjanganKerjaReklamasiTask.AssignAuditDate },
    component: PerpanjanganKerjaReklamasiTaskListComponent,
  },
  {
    path: 'evaluator-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaReklamasiTask.EvaluatorApproval },
        component: PerpanjanganKerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId',
        data: {
          task: PerpanjanganKerjaReklamasiTask.EvaluatorApproval,
        },
        component: PerpanjanganKerjaReklamasiFormComponent,
      },
      { path: ':permitId/checklist', component: PerpanjanganKerjaReklamasiChecklistFormComponent },
    ],
  },
  {
    path: 'coordinator-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaReklamasiTask.CoordinatorApproval },
        component: PerpanjanganKerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kasubdit-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaReklamasiTask.KasubditApproval },
        component: PerpanjanganKerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'direktur-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaReklamasiTask.DirekturApproval },
        component: PerpanjanganKerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kabag-hukum-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaReklamasiTask.KabagHukumApproval },
        component: PerpanjanganKerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'sesdit-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaReklamasiTask.SesditApproval },
        component: PerpanjanganKerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'dirjen-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaReklamasiTask.DirjenApproval },
        component: PerpanjanganKerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: ':permitId',
    component: PerpanjanganKerjaReklamasiFormComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PerpanjanganKerjaReklamasiRoutingModule {}
