import { NgModule } from '@angular/core';
import { SharedLayananModule } from '@app/modules/shared-layanan/shared-layanan.module';
import { SharedModule } from '@app/shared';
import { PBARoutingModule } from './pba.routing';
import { SalvageListComponent } from './salvage/salvage-list.component';
import { SalvageListFilterComponent } from './salvage/salvage-list-filter.component';
import { SalvageFormComponent } from './salvage/salvage-form.component';
import { SupervisorDataListComponent } from './components/supervisor-data-list.component';
import { SupervisorDataFormComponent } from './components/supervisor-data-form.component';
import { shipDataFormComponent } from './components/dropdown-ship/ship-data-form.component';
import { SalvageViewComponent } from './salvage/salvage-view.component';
import { SalvageTaskListComponent } from './salvage/salvage-task-list.component';
import { SalvageChecklistFormComponent } from './salvage/salvage-checklist-form.component';
import { TranslateSalvageStatusPipe } from './pipes/translate-salvage-status.pipe';
import { PembangunanInstalasiPerairanFormComponent } from './membangun-bangunan-instalasi-perairan/pembangunan-perairan-form.component';
import { PembangunanInstalasiPerairanListFilterComponent } from './membangun-bangunan-instalasi-perairan/pembangunan-perairan-list-filter.component';
import { PembangunanInstalasiPerairanListComponent } from './membangun-bangunan-instalasi-perairan/pembangunan-perairan-list.component';
import { TranslatePembangunanPerairanStatusPipe } from './pipes/translate-pembangunan-perairan-status.pipe';
import { PembangunanInstalasiPerairanChecklistFormComponent } from './membangun-bangunan-instalasi-perairan/pembangunan-perairan-checklist-form.component';
import { PembangunanInstalasiPerairanViewComponent } from './membangun-bangunan-instalasi-perairan/pembangunan-perairan-view.component';
import { PembangunanInstalasiPerairanTaskListComponent } from './membangun-bangunan-instalasi-perairan/pembangunan-perairan-task-list.component';
import { LocationListComponent } from './components/location-list/location-list.component';
import { PembangunanInstalasiPerairanEvaluatorFormComponent } from './membangun-bangunan-instalasi-perairan/pembangunan-perairan-evaluator-form.component';
import { SuttListComponent } from './sutt/sutt-list.component';
import { SuttChecklistFormComponent } from './sutt/sutt-checklist-form.component';
import { SuttTaskListComponent } from './sutt/sutt-task-list.component';
import { SuttViewComponent } from './sutt/sutt-view.component';
import { SuttFormComponent } from './sutt/sutt-form.component';
import { SuttListFilterComponent } from './sutt/sutt-list-filter.component';
import { SuttEvaluatorFormComponent } from './sutt/sutt-evaluator-form.component';
import { TranslateSuttStatusPipe } from './pipes/translate-sutt-status.pipe';
import { PemanfaatanInstalasiPerairanChecklistFormComponent } from './pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-checklist-form.component';
import { PemanfaatanInstalasiPerairanEvaluatorFormComponent } from './pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-evaluator-form.component';
import { PemanfaatanInstalasiPerairanFormComponent } from './pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-form.component';
import { PemanfaatanInstalasiPerairanListFilterComponent } from './pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-list-filter.component';
import { PemanfaatanInstalasiPerairanListComponent } from './pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-list.component';
import { PemanfaatanInstalasiPerairanTaskListComponent } from './pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-task-list.component';
import { PemanfaatanInstalasiPerairanViewComponent } from './pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-view.component';
import { TranslatePemanfaatanPerairanStatusPipe } from './pipes/translate-pemanfaatan-instalasi-perairan-status.pipe';
import { PembongkaranInstalasiPerairanChecklistFormComponent } from './membongkar-bangunan/pembongkaran-instalasi-perairan-checklist-form.component';
import { PembongkaranInstalasiPerairanEvaluatorFormComponent } from './membongkar-bangunan/pembongkaran-instalasi-perairan-evaluator-form.component';
import { PembongkaranInstalasiPerairanListFilterComponent } from './membongkar-bangunan/pembongkaran-instalasi-perairan-list-filter.component';
import { PembongkaranInstalasiPerairanListComponent } from './membongkar-bangunan/pembongkaran-instalasi-perairan-list.component';
import { PembongkaranInstalasiPerairanViewComponent } from './membongkar-bangunan/pembongkaran-instalasi-perairan-view.component';
import { PembongkaranInstalasiPerairanTaskListComponent } from './membongkar-bangunan/pembongkaran-instalasi-perairan-task-list.component';
import { PembongkaranInstalasiPerairanFormComponent } from './membongkar-bangunan/pembongkaran-instalasi-perairan-form.component';
import { TranslatePembongkaranInstalasiPerairanStatusPipe } from './pipes/translate-membongkar-bangunan-status.pipe';
import { SalvageEvaluatorFormComponent } from './salvage/salvage-evaluator-form.component';
import { PBADescriptionListComponent } from './components/description-list/description-list.component';
import { PBAInnerDescriptionListComponent } from './components/description-list/inner-description-list.component';
import { PembongkaranInstalasiPerairanStatusColorPipe } from './pipes/membongkar-bangunan-status-color.pipe';
import { PemanfaatanPerairanStatusColorPipe } from './pipes/pemanfaatan-instalasi-perairan-status-color.pipe';
import { PembangunanPerairanStatusColorPipe } from './pipes/pembangunan-perairan-status-color.pipe';
import { SalvageStatusColorPipe } from './pipes/salvage-status-color.pipe';
import { SuttStatusColorPipe } from './pipes/sutt-status-color.pipe';
import { VesselNamePipe } from './pipes/vessel-name.pipe';

@NgModule({
  declarations: [
    // SALVAGE PBA
    SalvageChecklistFormComponent,
    SalvageEvaluatorFormComponent,
    SalvageFormComponent,
    SalvageListComponent,
    SalvageListFilterComponent,
    SalvageTaskListComponent,
    SalvageViewComponent,

    // MEMBANGUN BANGUNAN INSTALASI DI PERAIRAN
    PembangunanInstalasiPerairanChecklistFormComponent,
    PembangunanInstalasiPerairanEvaluatorFormComponent,
    PembangunanInstalasiPerairanFormComponent,
    PembangunanInstalasiPerairanListFilterComponent,
    PembangunanInstalasiPerairanListComponent,
    PembangunanInstalasiPerairanTaskListComponent,
    PembangunanInstalasiPerairanViewComponent,

    // MEMBANGUN KABEL SALURAN UDARA ATAU SUTT
    SuttChecklistFormComponent,
    SuttEvaluatorFormComponent,
    SuttFormComponent,
    SuttListFilterComponent,
    SuttListComponent,
    SuttChecklistFormComponent,
    SuttTaskListComponent,
    SuttViewComponent,

    // Izin Perpanjangan Jangka Waktu Pemanfaatan Instalasi Perairan
    PemanfaatanInstalasiPerairanChecklistFormComponent,
    PemanfaatanInstalasiPerairanEvaluatorFormComponent,
    PemanfaatanInstalasiPerairanFormComponent,
    PemanfaatanInstalasiPerairanListFilterComponent,
    PemanfaatanInstalasiPerairanListComponent,
    PemanfaatanInstalasiPerairanTaskListComponent,
    PemanfaatanInstalasiPerairanViewComponent,

    // Izin Membongkar Bangunan dan atau Instalasi
    PembongkaranInstalasiPerairanChecklistFormComponent,
    PembongkaranInstalasiPerairanEvaluatorFormComponent,
    PembongkaranInstalasiPerairanFormComponent,
    PembongkaranInstalasiPerairanListFilterComponent,
    PembongkaranInstalasiPerairanListComponent,
    PembongkaranInstalasiPerairanTaskListComponent,
    PembongkaranInstalasiPerairanViewComponent,

    // COMPONENTS
    LocationListComponent,
    PBADescriptionListComponent,
    PBAInnerDescriptionListComponent,
    SupervisorDataListComponent,
    SupervisorDataFormComponent,
    shipDataFormComponent,

    // PIPES
    TranslateSalvageStatusPipe,
    TranslatePembangunanPerairanStatusPipe,
    TranslateSuttStatusPipe,
    TranslatePemanfaatanPerairanStatusPipe,
    TranslatePembongkaranInstalasiPerairanStatusPipe,
    PembongkaranInstalasiPerairanStatusColorPipe,
    PemanfaatanPerairanStatusColorPipe,
    PembangunanPerairanStatusColorPipe,
    SalvageStatusColorPipe,
    SuttStatusColorPipe,
    VesselNamePipe,
  ],
  imports: [SharedModule, SharedLayananModule, PBARoutingModule],
  exports: [],
  providers: [],
})
export class PBAModule {}
