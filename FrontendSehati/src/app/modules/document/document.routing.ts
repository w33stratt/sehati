import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AutoLoginRoleGuard } from '@app/core/guards/auto-login-role.guard';
import { EsignDocumentListComponent } from './components/esign/esign-document-list.component';
import { EsignDocumentFormComponent } from './components/esign/esign-document-form.component';
import { BasePageComponent } from '@app/shared/components/base-page/base-page.component';

export const routes: Routes = [
  {
    path: '',
    component: BasePageComponent,
    canActivate: [AutoLoginRoleGuard],
    data: { roles: ['all'] },
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'esign' },
      {
        path: 'esign',
        children: [
          { path: '', component: EsignDocumentListComponent },
          { path: 'create', component: EsignDocumentFormComponent },
          { path: ':documentId', component: EsignDocumentFormComponent },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DocumentRoutingModule {}
