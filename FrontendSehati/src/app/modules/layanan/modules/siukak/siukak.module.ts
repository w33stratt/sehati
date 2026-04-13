import { NgModule } from '@angular/core';
import { SharedLayananModule } from '@app/modules/shared-layanan/shared-layanan.module';
import { SharedModule } from '@app/shared';
import { SiukakAssignAuditDateFormComponent } from './components/siukak-assign-audit-date-form.component';
import { SiukakExpertFormComponent } from './components/siukak-expert-form.component';
import { SiukakExpertListComponent } from './components/siukak-expert-list.component';
import { SiukakChecklistFormComponent } from './permit/siukak-checklist-form.component';
import { SiukakFormComponent } from './permit/siukak-form.component';
import { SiukakListFilterComponent } from './permit/siukak-list-filter.component';
import { SiukakListComponent } from './permit/siukak-list.component';
import { SiukakTaskListComponent } from './permit/siukak-task-list.component';
import { SiukakViewComponent } from './permit/siukak-view.component';
import { TranslateSiukakDocumentTypePipe } from './pipes/translate-siukak-document-type.pipe';
import { TranslateSiukakStatusPipe } from './pipes/translate-siukak-status.pipe';
import { SiukakRoutingModule } from './siukak.routing';
import { SiukakStatusColorPipe } from './pipes/siukak-status-color.pipe';
import { SiukakAuditorFormComponent } from './components/siukak-auditor-form.component';
import { SiukakConclusionFormComponent } from './components/siukak-conclusion-form.component';
import { TranslateSiukakExpertTypePipe } from './pipes/translate-siukak-expert-type.pipe';
import { SiukakNcFormComponent } from './components/siukak-nc-form.component';
import { SiukakDocumentCheckerPipe } from './pipes/siukak-document-checker';
import { SiukakInputFormNumberFormComponent } from './components/siukak-input-form-number-form.component';

@NgModule({
  declarations: [
    SiukakListComponent,
    SiukakListFilterComponent,
    SiukakFormComponent,
    SiukakTaskListComponent,
    SiukakChecklistFormComponent,
    SiukakViewComponent,
    SiukakExpertListComponent,
    SiukakExpertFormComponent,
    SiukakAssignAuditDateFormComponent,
    SiukakAuditorFormComponent,
    SiukakConclusionFormComponent,
    SiukakNcFormComponent,
    SiukakInputFormNumberFormComponent,

    // PIPES
    TranslateSiukakStatusPipe,
    TranslateSiukakDocumentTypePipe,
    SiukakStatusColorPipe,
    TranslateSiukakExpertTypePipe,
    SiukakDocumentCheckerPipe,
  ],
  imports: [SharedModule, SharedLayananModule, SiukakRoutingModule],
  exports: [],
  providers: [],
})
export class SiukakModule {}
