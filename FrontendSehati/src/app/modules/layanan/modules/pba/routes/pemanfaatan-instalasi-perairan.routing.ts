import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PemanfaatanInstalasiPerairanListComponent } from '../pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-list.component';
import { PemanfaatanInstalasiPerairanTaskListComponent } from '../pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-task-list.component';
import { PemanfaatanInstalasiPerairanTask } from '@app/core/models/gen/pemanfaatanInstalasiPerairanTask';
import { PemanfaatanInstalasiPerairanFormComponent } from '../pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-form.component';
import { PemanfaatanInstalasiPerairanChecklistFormComponent } from '../pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-checklist-form.component';

export const routes: Routes = [
  { path: '', component: PemanfaatanInstalasiPerairanListComponent },
  { path: 'create', component: PemanfaatanInstalasiPerairanFormComponent },
  {
    path: 'evaluator-approval',
    children: [
      {
        path: '',
        data: { task: PemanfaatanInstalasiPerairanTask.EvaluatorApproval },
        component: PemanfaatanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PemanfaatanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'coordinator-approval',
    children: [
      {
        path: '',
        data: { task: PemanfaatanInstalasiPerairanTask.CoordinatorApproval },
        component: PemanfaatanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PemanfaatanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kasubdit-approval',
    children: [
      {
        path: '',
        data: { task: PemanfaatanInstalasiPerairanTask.KasubditApproval },
        component: PemanfaatanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PemanfaatanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'direktur-approval',
    children: [
      {
        path: '',
        data: { task: PemanfaatanInstalasiPerairanTask.DirekturApproval },
        component: PemanfaatanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PemanfaatanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kabag-hukum-approval',
    children: [
      {
        path: '',
        data: { task: PemanfaatanInstalasiPerairanTask.KabagHukumApproval },
        component: PemanfaatanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PemanfaatanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'sesdit-approval',
    children: [
      {
        path: '',
        data: { task: PemanfaatanInstalasiPerairanTask.SesditApproval },
        component: PemanfaatanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PemanfaatanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'dirjen-approval',
    children: [
      {
        path: '',
        data: { task: PemanfaatanInstalasiPerairanTask.DirjenApproval },
        component: PemanfaatanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PemanfaatanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  { path: ':permitId', component: PemanfaatanInstalasiPerairanFormComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PemanfaatanInstalasiPerairanRoutingModule {}
