import { NgModule } from '@angular/core';
import { SharedLayananModule } from '@app/modules/shared-layanan/shared-layanan.module';
import { SharedModule } from '@app/shared';
import { RsoListComponent } from './components/rso-list/rso-list.component';
import { RsoViewComponent } from './components/rso-list/rso-view.component';
import { RsoRoutingModule } from './rso.routing';
import { RsoStatusColorPipe } from './pipes/rso-status-color.pipe';
import { RsoStatusTranslatePipe } from './pipes/rso-status-translate.pipe';
import { RsoCategoryTranslatePipe } from './pipes/rso-category.pipe';
import { RsoListFilterComponent } from './components/rso-list/rso-list-filter.component';
import { RsoFormComponent } from './components/rso-form/rso-form.component';
import { RsoChecklistFormComponent } from './components/rso-form/rso-checklist-form.component';
import { RsoTaskListComponent } from './components/rso-list/rso-task-list.component';
import { RsoAssignAuditDateFormComponent } from './components/rso-form/rso-assign-audit-date-form.component';
import { RsoExpertListComponent } from './components/rso-form/rso-expert-list.component';
import { RsoExpertFormComponent } from './components/rso-form/rso-expert-form.component';
import { RsoExpertTypeTranslatePipe } from './pipes/rso-expert-type-translate.pipe';
import { RsoUploadPresentationReportFormComponent } from './components/rso-form/rso-upload-presentation-report-form.component';
import { RsoDocumentCheckedPipe } from './pipes/rso-document-checker';

@NgModule({
  declarations: [
    RsoListComponent,
    RsoListFilterComponent,
    RsoViewComponent,
    RsoFormComponent,
    RsoChecklistFormComponent,
    RsoTaskListComponent,
    RsoAssignAuditDateFormComponent,
    RsoUploadPresentationReportFormComponent,
    RsoExpertListComponent,
    RsoExpertFormComponent,

    // PIPES
    RsoStatusColorPipe,
    RsoStatusTranslatePipe,
    RsoCategoryTranslatePipe,
    RsoExpertTypeTranslatePipe,
    RsoDocumentCheckedPipe
  ],
  imports: [SharedModule, SharedLayananModule, RsoRoutingModule],
  exports: [],
  providers: [],
})
export class RsoModule { }
