import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PerpanjanganKerukDanReklamasiFormComponent } from '../perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-form.component';
import { PerpanjanganKerukDanReklamasiListComponent } from '../perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-list.component';
import { PerpanjanganKerjaKerukReklamasiTask } from '@app/core/models/gen/perpanjanganKerjaKerukReklamasiTask';
import { PerpanjanganKerukDanReklamasiTaskListComponent } from '../perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-task-list.component';
import { PerpanjanganKerukDanReklamasiChecklistFormComponent } from '../perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-checklist-form.component';

export const routes: Routes = [
  { path: '', component: PerpanjanganKerukDanReklamasiListComponent },
  {
    path: 'assign-audit-date',
    data: { task: PerpanjanganKerjaKerukReklamasiTask.AssignAuditDate },
    component: PerpanjanganKerukDanReklamasiTaskListComponent,
  },
  {
    path: 'evaluator-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukReklamasiTask.EvaluatorApproval },
        component: PerpanjanganKerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId',
        data: {
          task: PerpanjanganKerjaKerukReklamasiTask.EvaluatorApproval,
        },
        component: PerpanjanganKerukDanReklamasiFormComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'coordinator-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukReklamasiTask.CoordinatorApproval },
        component: PerpanjanganKerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kasubdit-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukReklamasiTask.KasubditApproval },
        component: PerpanjanganKerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'direktur-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukReklamasiTask.DirekturApproval },
        component: PerpanjanganKerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kabag-hukum-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukReklamasiTask.KabagHukumApproval },
        component: PerpanjanganKerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'sesdit-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukReklamasiTask.SesditApproval },
        component: PerpanjanganKerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: 'dirjen-approval',
    children: [
      {
        path: '',
        data: { task: PerpanjanganKerjaKerukReklamasiTask.DirjenApproval },
        component: PerpanjanganKerukDanReklamasiTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PerpanjanganKerukDanReklamasiChecklistFormComponent,
      },
    ],
  },
  {
    path: ':permitId',
    component: PerpanjanganKerukDanReklamasiFormComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PerpanjanganKerukDanReklamasiRoutingModule {}
