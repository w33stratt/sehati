import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PembongkaranInstalasiPerairanListComponent } from '../membongkar-bangunan/pembongkaran-instalasi-perairan-list.component';
import { PembongkaranInstalasiPerairanFormComponent } from '../membongkar-bangunan/pembongkaran-instalasi-perairan-form.component';
import { PembongkaranInstalasiPerairanTask } from '@app/core/models/gen/pembongkaranInstalasiPerairanTask';
import { PembongkaranInstalasiPerairanTaskListComponent } from '../membongkar-bangunan/pembongkaran-instalasi-perairan-task-list.component';
import { PembongkaranInstalasiPerairanChecklistFormComponent } from '../membongkar-bangunan/pembongkaran-instalasi-perairan-checklist-form.component';

export const routes: Routes = [
  { path: '', component: PembongkaranInstalasiPerairanListComponent },
  { path: 'create', component: PembongkaranInstalasiPerairanFormComponent },
  {
    path: 'evaluator-approval',
    children: [
      {
        path: '',
        data: { task: PembongkaranInstalasiPerairanTask.EvaluatorApproval },
        component: PembongkaranInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembongkaranInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'coordinator-approval',
    children: [
      {
        path: '',
        data: { task: PembongkaranInstalasiPerairanTask.CoordinatorApproval },
        component: PembongkaranInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembongkaranInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kasubdit-approval',
    children: [
      {
        path: '',
        data: { task: PembongkaranInstalasiPerairanTask.KasubditApproval },
        component: PembongkaranInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembongkaranInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'direktur-approval',
    children: [
      {
        path: '',
        data: { task: PembongkaranInstalasiPerairanTask.DirekturApproval },
        component: PembongkaranInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembongkaranInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kabag-hukum-approval',
    children: [
      {
        path: '',
        data: { task: PembongkaranInstalasiPerairanTask.KabagHukumApproval },
        component: PembongkaranInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembongkaranInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'sesdit-approval',
    children: [
      {
        path: '',
        data: { task: PembongkaranInstalasiPerairanTask.SesditApproval },
        component: PembongkaranInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembongkaranInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'dirjen-approval',
    children: [
      {
        path: '',
        data: { task: PembongkaranInstalasiPerairanTask.DirjenApproval },
        component: PembongkaranInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembongkaranInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  { path: ':permitId', component: PembongkaranInstalasiPerairanFormComponent },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MembongkarBangunanRoutingModule {}
