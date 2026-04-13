import { NgModule } from '@angular/core';
import { SharedLayananModule } from '@app/modules/shared-layanan/shared-layanan.module';
import { SharedModule } from '@app/shared';
import { PemanfaatanGarisPantaiDetailsComponent } from './components/pemanfaatan-garis-pantai-details/pemanfaatan-garis-pantai-details.component';
import { PemanfaatanGarisPantaiFormComponent } from './components/pemanfaatan-garis-pantai-form/pemanfaatan-garis-pantai-form.component';
import { PemanfaatanGarisPantaiListFilterComponent } from './components/pemanfaatan-garis-pantai-list/pemanfaatan-garis-pantai-list-filter.component';
import { PemanfaatanGarisPantaiListComponent } from './components/pemanfaatan-garis-pantai-list/pemanfaatan-garis-pantai-list.component';
import { PemanfaatanGarisPantaiTaskListComponent } from './components/pemanfaatan-garis-pantai-list/pemanfaatan-garis-pantai-task-list.component';
import { PemanfaatanGarisPantaiViewComponent } from './components/pemanfaatan-garis-pantai-list/pemanfaatan-garis-pantai-view.component';
import { GarisPantaiRoutingModule } from './garis-pantai.routing';
import { PemanfaatanGarisPantaiCategoryTranslatePipe } from './pipes/pemanfaatan-garis-pantai-status-category.pipe';
import { PemanfaatanGarisPantaiStatusColorPipe } from './pipes/pemanfaatan-garis-pantai-status-color.pipe';
import { PemanfaatanGarisPantaiStatusTranslatePipe } from './pipes/pemanfaatan-garis-pantai-status-translate.pipe';
import { PemanfaatanGarisPantaiChecklistFormComponent } from './components/pemanfaatan-garis-pantai-form/pemanfaatan-garis-pantai-checklist-form.component';

@NgModule({
  declarations: [
    PemanfaatanGarisPantaiListComponent,
    PemanfaatanGarisPantaiTaskListComponent,
    PemanfaatanGarisPantaiListFilterComponent,
    PemanfaatanGarisPantaiFormComponent,
    PemanfaatanGarisPantaiViewComponent,
    PemanfaatanGarisPantaiDetailsComponent,
    PemanfaatanGarisPantaiChecklistFormComponent,

    // PIPES
    PemanfaatanGarisPantaiStatusColorPipe,
    PemanfaatanGarisPantaiStatusTranslatePipe,
    PemanfaatanGarisPantaiCategoryTranslatePipe,
  ],
  imports: [
    SharedModule,
    SharedLayananModule,
    GarisPantaiRoutingModule,
  ],
  exports: [],
  providers: [],
})
export class GarisPantaiModule {}
