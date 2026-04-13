import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PembangunanInstalasiPerairanListComponent } from '../membangun-bangunan-instalasi-perairan/pembangunan-perairan-list.component';
import { PembangunanInstalasiPerairanFormComponent } from '../membangun-bangunan-instalasi-perairan/pembangunan-perairan-form.component';
import { PembangunanInstalasiPerairanTask } from '@app/core/models/gen/pembangunanInstalasiPerairanTask';
import { PembangunanInstalasiPerairanTaskListComponent } from '../membangun-bangunan-instalasi-perairan/pembangunan-perairan-task-list.component';
import { PembangunanInstalasiPerairanChecklistFormComponent } from '../membangun-bangunan-instalasi-perairan/pembangunan-perairan-checklist-form.component';

export const routes: Routes = [
  { path: '', component: PembangunanInstalasiPerairanListComponent },
  { path: 'create', component: PembangunanInstalasiPerairanFormComponent },
  {
    path: 'evaluator-approval',
    children: [
      {
        path: '',
        data: { task: PembangunanInstalasiPerairanTask.EvaluatorApproval },
        component: PembangunanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembangunanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'coordinator-approval',
    children: [
      {
        path: '',
        data: { task: PembangunanInstalasiPerairanTask.CoordinatorApproval },
        component: PembangunanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembangunanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kasubdit-approval',
    children: [
      {
        path: '',
        data: { task: PembangunanInstalasiPerairanTask.KasubditApproval },
        component: PembangunanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembangunanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'direktur-approval',
    children: [
      {
        path: '',
        data: { task: PembangunanInstalasiPerairanTask.DirekturApproval },
        component: PembangunanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembangunanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'kabag-hukum-approval',
    children: [
      {
        path: '',
        data: { task: PembangunanInstalasiPerairanTask.KabagHukumApproval },
        component: PembangunanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembangunanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'sesdit-approval',
    children: [
      {
        path: '',
        data: { task: PembangunanInstalasiPerairanTask.SesditApproval },
        component: PembangunanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembangunanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  {
    path: 'dirjen-approval',
    children: [
      {
        path: '',
        data: { task: PembangunanInstalasiPerairanTask.DirjenApproval },
        component: PembangunanInstalasiPerairanTaskListComponent,
      },
      {
        path: ':permitId/checklist',
        component: PembangunanInstalasiPerairanChecklistFormComponent,
      },
    ],
  },
  { path: ':permitId', component: PembangunanInstalasiPerairanFormComponent },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MembangunBangunanInstalasiPerairanRoutingModule {}
