import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { KerjaReklamasiListComponent } from '../kerja-reklamasi/kerja-reklamasi-list.component';
import { KerjaReklamasiFormComponent } from '../kerja-reklamasi/kerja-reklamasi-form.component';
import { KerjaReklamasiTask } from '@app/core/models/gen/kerjaReklamasiTask';
import { KerjaReklamasiTaskListComponent } from '../kerja-reklamasi/kerja-reklamasi-task-list.component';
import { KerjaReklamasiChecklistFormComponent } from '../kerja-reklamasi/kerja-reklamasi-checklist-form.component';

export const routes: Routes = [
  { path: '', component: KerjaReklamasiListComponent },
  { path: 'create', component: KerjaReklamasiFormComponent },
  {
    path: 'assign-audit-date',
    data: { task: KerjaReklamasiTask.AssignAuditDate },
    component: KerjaReklamasiTaskListComponent,
  },
  {
    path: 'evaluator-approval',
    children: [
      {
        path: '',
        data: { task: KerjaReklamasiTask.EvaluatorApproval },
        component: KerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId',
        data: { task: KerjaReklamasiTask.EvaluatorApproval },
        component: KerjaReklamasiFormComponent,
      },
      { path: ':permitId/checklist', component: KerjaReklamasiChecklistFormComponent },
    ],
  },
  {
    path: 'coordinator-approval',
    children: [
      {
        path: '',
        data: { task: KerjaReklamasiTask.CoordinatorApproval },
        component: KerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kasubdit-approval',
    children: [
      {
        path: '',
        data: { task: KerjaReklamasiTask.KasubditApproval },
        component: KerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'direktur-approval',
    children: [
      {
        path: '',
        data: { task: KerjaReklamasiTask.DirekturApproval },
        component: KerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kabag-hukum-approval',
    children: [
      {
        path: '',
        data: { task: KerjaReklamasiTask.KabagHukumApproval },
        component: KerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'sesdit-approval',
    children: [
      {
        path: '',
        data: { task: KerjaReklamasiTask.SesditApproval },
        component: KerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'dirjen-approval',
    children: [
      {
        path: '',
        data: { task: KerjaReklamasiTask.DirjenApproval },
        component: KerjaReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerjaReklamasiChecklistFormComponent,
      },
    ],
  },
  { path: ':permitId', component: KerjaReklamasiFormComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class KerjaReklamasiRoutingModule {}
