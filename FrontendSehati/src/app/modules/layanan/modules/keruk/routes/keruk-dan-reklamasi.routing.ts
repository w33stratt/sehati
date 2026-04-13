import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { KerukDanReklamasiListComponent } from '../keruk-dan-reklamasi/keruk-dan-reklamasi-list.component';
import { KerukDanReklamasiFormComponent } from '../keruk-dan-reklamasi/keruk-dan-reklamasi-form.component';
import { KerjaKerukReklamasiTask } from '@app/core/models/gen/kerjaKerukReklamasiTask';
import { KerukDanReklamasiTaskListComponent } from '../keruk-dan-reklamasi/keruk-dan-reklamasi-task-list.component';
import { KerukDanReklamasiChecklistFormComponent } from '../keruk-dan-reklamasi/keruk-dan-reklamasi-checklist-form.component';

export const routes: Routes = [
  { path: '', component: KerukDanReklamasiListComponent },
  { path: 'create', component: KerukDanReklamasiFormComponent },
  {
    path: 'assign-audit-date',
    data: { task: KerjaKerukReklamasiTask.AssignAuditDate },
    component: KerukDanReklamasiTaskListComponent,
  },
  {
    path: 'evaluator-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukReklamasiTask.EvaluatorApproval },
        component: KerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId',
        data: { task: KerjaKerukReklamasiTask.EvaluatorApproval },
        component: KerukDanReklamasiFormComponent,
      },
      { path: ':permitId/checklist', component: KerukDanReklamasiChecklistFormComponent },
    ],
  },
  {
    path: 'coordinator-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukReklamasiTask.CoordinatorApproval },
        component: KerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kasubdit-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukReklamasiTask.KasubditApproval },
        component: KerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'direktur-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukReklamasiTask.DirekturApproval },
        component: KerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kabag-hukum-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukReklamasiTask.KabagHukumApproval },
        component: KerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'sesdit-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukReklamasiTask.SesditApproval },
        component: KerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'dirjen-approval',
    children: [
      {
        path: '',
        data: { task: KerjaKerukReklamasiTask.DirjenApproval },
        component: KerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: KerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  { path: ':permitId', component: KerukDanReklamasiFormComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class KerukDanReklamasiRoutingModule {}
