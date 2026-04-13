import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PemanfaatanGarisPantaiListComponent } from './components/pemanfaatan-garis-pantai-list/pemanfaatan-garis-pantai-list.component';
import { PemanfaatanGarisPantaiFormComponent } from './components/pemanfaatan-garis-pantai-form/pemanfaatan-garis-pantai-form.component';
import { PemanfaatanGarisPantaiTask } from '@app/core/models/gen/pemanfaatanGarisPantaiTask';
import { PemanfaatanGarisPantaiTaskListComponent } from './components/pemanfaatan-garis-pantai-list/pemanfaatan-garis-pantai-task-list.component';
import { PemanfaatanGarisPantaiChecklistFormComponent } from './components/pemanfaatan-garis-pantai-form/pemanfaatan-garis-pantai-checklist-form.component';

export const routes: Routes = [
  {
    path: 'pemanfaatan',
    children: [
      { path: '', component: PemanfaatanGarisPantaiListComponent },
      { path: 'create', component: PemanfaatanGarisPantaiFormComponent },
      {
        path: 'port-authority-verification',
        data: { task: PemanfaatanGarisPantaiTask.PortAuthorityVerification },
        component: PemanfaatanGarisPantaiTaskListComponent,
      },
      {
        path: 'evaluator-approval',
        data: { task: PemanfaatanGarisPantaiTask.EvaluatorApproval },
        component: PemanfaatanGarisPantaiTaskListComponent,
      },
      {
        path: 'coordinator-approval',
        data: { task: PemanfaatanGarisPantaiTask.CoordinatorApproval },
        component: PemanfaatanGarisPantaiTaskListComponent,
      },
      {
        path: 'kasubdit-approval',
        data: { task: PemanfaatanGarisPantaiTask.KasubditApproval },
        component: PemanfaatanGarisPantaiTaskListComponent,
      },
      {
        path: 'direktur-approval',
        data: { task: PemanfaatanGarisPantaiTask.DirekturApproval },
        component: PemanfaatanGarisPantaiTaskListComponent,
      },
      {
        path: 'kabag-hukum-approval',
        data: { task: PemanfaatanGarisPantaiTask.KabagHukumApproval },
        component: PemanfaatanGarisPantaiTaskListComponent,
      },      
      {
        path: 'dirjen-approval',
        data: { task: PemanfaatanGarisPantaiTask.DirjenApproval },
        component: PemanfaatanGarisPantaiTaskListComponent,
      },
      { path: ':id', component: PemanfaatanGarisPantaiFormComponent },
      { path: ':permitId/checklist', component: PemanfaatanGarisPantaiChecklistFormComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GarisPantaiRoutingModule {}
