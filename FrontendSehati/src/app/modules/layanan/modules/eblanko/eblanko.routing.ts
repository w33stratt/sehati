import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EblankoListComponent } from './components/eblanko-list/eblanko-list.component';
import { EblankoFormComponent } from './components/eblanko-form/eblanko-form.component';
import { EblankoTask } from '@app/core/models/gen/eblankoTask';
import { EblankoTaskListComponent } from './components/eblanko-list/eblanko-task-list.component';

export const routes: Routes = [
  { path: '', component: EblankoListComponent },
  {
    path: 'operator-approval',
    data: { task: EblankoTask.OperatorVerification },
    component: EblankoTaskListComponent,
  },
  {
    path: 'treasurer-approval',
    data: { task: EblankoTask.TreasurerApproval },
    component: EblankoTaskListComponent,
  },
  {
    path: 'create',
    component: EblankoFormComponent,
  },
  { path: ':id', component: EblankoFormComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EblankoRoutingModule { }
