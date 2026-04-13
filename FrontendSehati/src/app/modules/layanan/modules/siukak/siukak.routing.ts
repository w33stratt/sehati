import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SiukakTask } from '@app/core/models/gen/siukakTask';
import { SiukakChecklistFormComponent } from './permit/siukak-checklist-form.component';
import { SiukakFormComponent } from './permit/siukak-form.component';
import { SiukakListComponent } from './permit/siukak-list.component';
import { SiukakTaskListComponent } from './permit/siukak-task-list.component';

export const routes: Routes = [
  {
    path: 'permit',
    children: [
      { path: '', component: SiukakListComponent },
      {
        path: 'ptsa-approval',
        data: { task: SiukakTask.PtsaApproval },
        component: SiukakTaskListComponent,
      },
      {
        path: 'assign-evaluator',
        data: { task: SiukakTask.AssignEvaluator },
        component: SiukakTaskListComponent,
      },
      {
        path: 'assign-audit-date',
        data: { task: SiukakTask.AssignAuditDate },
        component: SiukakTaskListComponent,
      },
      {
        path: 'evaluator-verification',
        children: [
          {
            path: '',
            data: { task: SiukakTask.EvaluatorVerification },
            component: SiukakTaskListComponent,
          },
          {
            path: ':permitId/checklist',
            component: SiukakChecklistFormComponent,
          },
        ],
      },
      {
        path: 'nc-upload',
        data: { task: SiukakTask.NCUpload },
        component: SiukakTaskListComponent,
      },
      {
        path: 'kasi-approval',
        data: { task: SiukakTask.KasiApproval },
        component: SiukakTaskListComponent,
      },
      {
        path: 'kasubdit-approval',
        data: { task: SiukakTask.KasubditApproval },
        component: SiukakTaskListComponent,
      },
      {
        path: 'direktur-approval',
        data: { task: SiukakTask.DirekturApproval },
        component: SiukakTaskListComponent,
      },
      {
        path: 'kabag-hukum-approval',
        data: { task: SiukakTask.KabagHukumApproval },
        component: SiukakTaskListComponent,
      },
      {
        path: 'assign-permit-number',
        data: { task: SiukakTask.AssignPermitNumber },
        component: SiukakTaskListComponent,
      },
      {
        path: 'dirjen-approval',
        data: { task: SiukakTask.DirjenApproval },
        component: SiukakTaskListComponent,
      },
      {
        path: 'dirjen-signature',
        data: { task: SiukakTask.DirjenSignature },
        component: SiukakTaskListComponent,
      },
      {
        path: 'finalize',
        data: { task: SiukakTask.Finalize },
        component: SiukakTaskListComponent,
      },
      { path: ':permitId', component: SiukakFormComponent },
      { path: ':permitId/checklist', component: SiukakChecklistFormComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SiukakRoutingModule {}
