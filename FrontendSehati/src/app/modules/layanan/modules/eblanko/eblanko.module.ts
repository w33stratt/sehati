import { NgModule } from '@angular/core';
import { SharedLayananModule } from '@app/modules/shared-layanan/shared-layanan.module';
import { SharedModule } from '@app/shared';
import { EblankoRoutingModule } from './eblanko.routing';
import { EblankoListComponent } from './components/eblanko-list/eblanko-list.component';
import { EblankoFormComponent } from './components/eblanko-form/eblanko-form.component';
import { EblankoVesselFormComponent } from './components/eblanko-vessels/eblanko-vessel-form.component';
import { EblankoCargoServiceFormComponent } from './components/eblanko-cargo-service/eblanko-cargo-service-form.component';
import { EblankoPortFormComponent } from './components/eblanko-port/eblanko-port-form.component';
import { EblankoCargoServiceInfoListComponent } from './components/eblanko-cargo-service-info/list/eblanko-cargo-service-info-list.component';
import { EblankoCargoServiceInfoFormComponent } from './components/eblanko-cargo-service-info/form/eblanko-cargo-service-info-form.component';
import { EblankoCargoServiceTypePipe } from './pipes/eblanko-cargo-service-type-pipe';
import { EblankoCargoDestinationTypePipe } from './pipes/eblanko-cargo-destination-type-pipe';
import { EblankoStatusColorPipe } from './pipes/eblanko-status-color.pipe';
import { EblankoStatusTranslatePipe } from './pipes/eblanko-status-translate.pipe';
import { EblankoListFilterComponent } from './components/eblanko-list/eblanko-list-filter.component';
import { EblankoViewComponent } from './components/eblanko-list/eblanko-view.component';
import { EblankoCategoryTranslatePipe } from './pipes/eblanko-category.pipe';
import { EblankoVesselServiceTypePipe } from './pipes/eblanko-vessel-service-type-pipe';
import { EblankoVesselServiceInfoListComponent } from './components/eblanko-vessel-service-info/list/eblanko-vessel-service-info-list.component';
import { EblankoVesselServiceInfoFormComponent } from './components/eblanko-vessel-service-info/form/eblanko-vessel-service-info-form.component';
import { EblankoPnbpListComponent } from './components/eblanko-pnbp/list/eblanko-pnbp-list.component';
import { EblankoPnbpFormComponent } from './components/eblanko-pnbp/form/eblanko-pnbp-form.component';
import { EblankoSbnpServiceInfoListComponent } from './components/eblanko-sbnp-service-info/list/eblanko-sbnp-service-info-list.component';
import { EblankoSbnpServiceInfoFormComponent } from './components/eblanko-sbnp-service-info/form/eblanko-sbnp-service-info-form.component';
import { EblankoEquipmentServiceInfoListComponent } from './components/eblanko-equipment-service-info/list/eblanko-equipment-service-info-list.component';
import { EblankoEquipmentServiceInfoFormComponent } from './components/eblanko-equipment-service-info/form/eblanko-equipment-service-info-form.component';
import { EblankoPortOtherServiceInfoListComponent } from './components/eblanko-port-other-service-info/list/eblanko-port-other-service-info-list.component';
import { EblankoPortOtherServiceInfoFormComponent } from './components/eblanko-port-other-service-info/form/eblanko-port-other-service-info-form.component';
import { EblankoConcessionServiceInfoFormComponent } from './components/eblanko-concession-service-info/form/eblanko-concession-service-info-form.component';
import { EblankoConcessionServiceInfoListComponent } from './components/eblanko-concession-service-info/list/eblanko-concession-service-info-list.component';
import { EblankoConcessionServiceFormComponent } from './components/eblanko-concession-service/eblanko-concession-service-form.component';
import { EblankoVesselTrafficServiceInfoListComponent } from './components/eblanko-vessel-traffic-service-info/list/eblanko-vessel-traffic-service-info-list.component';
import { EblankoVesselTrafficServiceInfoFormComponent } from './components/eblanko-vessel-traffic-service-info/form/eblanko-vessel-traffic-service-info-form.component';
import { EblankoPupServiceInfoListComponent } from './components/eblanko-pup-service-info/list/eblanko-pup-service-info-list.component';
import { EblankoPupServiceInfoFormComponent } from './components/eblanko-pup-service-info/form/eblanko-pup-service-info-form.component';
import { EblankoPupServiceFormComponent } from './components/eblanko-pup-service/eblanko-pup-service-form.component';
import { EblankoBerthingContributionServiceFormComponent } from './components/eblanko-berthing-contribution-service/eblanko-berthing-contribution-service-form.component';
import { EblankoBerthingContributionServiceInfoListComponent } from './components/eblanko-berthing-contribution-service-info/list/eblanko-berthing-contribution-service-info-list.component';
import { EblankoBerthingContributionServiceInfoFormComponent } from './components/eblanko-berthing-contribution-service-info/form/eblanko-berthing-contribution-service-info-form.component';
import { EblankoStevedoringServiceFormComponent } from './components/eblanko-stevedoring-service/eblanko-stevedoring-service-form.component';
import { EblankoMasterCableServiceFormComponent } from './components/eblanko-master-cable-service/eblanko-master-cable-service-form.component';
import { EblankoStevedoringServiceInfoFormComponent } from './components/eblanko-stevedoring-service-info/form/eblanko-stevedoring-service-info-form.component';
import { EblankoStevedoringServiceInfoListComponent } from './components/eblanko-stevedoring-service-info/list/eblanko-stevedoring-service-info-list.component';
import { EblankoTaskListComponent } from './components/eblanko-list/eblanko-task-list.component';
import { EblankoCargoClassificationTranslatePipe } from './pipes/eblanko-cargo-classification-translate-pipe';
import { EblankoBerthingContributionDestinationTypePipe } from './pipes/eblanko-berthing-contribution-destination-type-pipe';
import { EblankoGlobalServiceFormComponent } from './components/eblanko-global-service/eblanko-global-service-form.component';
import { EblankoGlobalServiceInfoListComponent } from './components/eblanko-global-service-info/list/eblanko-global-service-info-list.component';
import { EblankoGlobalServiceInfoFormComponent } from './components/eblanko-global-service-info/form/eblanko-global-service-info-form.component';
import { EblankoWaterwayUsageServiceInfoListComponent } from './components/eblanko-waterway-usage-service-info/list/eblanko-waterway-usage-service-info-list.component';
import { EblankoWaterwayUsageServiceInfoFormComponent } from './components/eblanko-waterway-usage-service-info/form/eblanko-waterway-usage-service-info-form.component';

import { EblankoBerthingSubCategoryTranslatePipe } from './pipes/eblanko-berthing-sub-category-translate-type.pipe';
import { DotNumberFormatPipe } from './pipes/dot-number-format-pipe';

@NgModule({
  declarations: [
    EblankoTaskListComponent,
    EblankoListComponent,
    EblankoListFilterComponent,
    EblankoFormComponent,
    EblankoVesselFormComponent,
    EblankoCargoServiceFormComponent,
    EblankoPortFormComponent,
    EblankoViewComponent,
    EblankoPnbpListComponent,
    EblankoPnbpFormComponent,
    EblankoPupServiceFormComponent,
    EblankoBerthingContributionServiceFormComponent,
    EblankoStevedoringServiceFormComponent,
    EblankoMasterCableServiceFormComponent,
    EblankoGlobalServiceFormComponent,

    // Eblanko Cargo Service Info
    EblankoCargoServiceInfoListComponent,
    EblankoCargoServiceInfoFormComponent,

    // Eblanko Vessel Service Info
    EblankoVesselServiceInfoListComponent,
    EblankoVesselServiceInfoFormComponent,

    // Eblanko Sbnp Service Info
    EblankoSbnpServiceInfoListComponent,
    EblankoSbnpServiceInfoFormComponent,

    // Eblanko Sbnp Service Info
    EblankoVesselTrafficServiceInfoListComponent,
    EblankoVesselTrafficServiceInfoFormComponent,

    // Eblanko Equipment Service Info
    EblankoEquipmentServiceInfoListComponent,
    EblankoEquipmentServiceInfoFormComponent,

    // Eblanko Port Other Service Info
    EblankoPortOtherServiceInfoListComponent,
    EblankoPortOtherServiceInfoFormComponent,

    EblankoConcessionServiceFormComponent,

    // Eblanko Concession Service Info
    EblankoConcessionServiceInfoListComponent,
    EblankoConcessionServiceInfoFormComponent,

    // Eblanko Pup Service Info
    EblankoPupServiceInfoListComponent,
    EblankoPupServiceInfoFormComponent,

    // Eblanko Berthing Service Info
    EblankoBerthingContributionServiceInfoListComponent,
    EblankoBerthingContributionServiceInfoFormComponent,
    
    // Eblanko Stevefdoring Service Info
    EblankoStevedoringServiceInfoListComponent,
    EblankoStevedoringServiceInfoFormComponent,

    //Eblanko Global
    EblankoGlobalServiceInfoListComponent,
    EblankoGlobalServiceInfoFormComponent,

     //Eblanko Jasa Penggunaan Perairan
     EblankoWaterwayUsageServiceInfoListComponent,
     EblankoWaterwayUsageServiceInfoFormComponent,

    // PIPES
    EblankoCargoServiceTypePipe,
    EblankoCargoDestinationTypePipe,
    EblankoStatusColorPipe,
    EblankoStatusTranslatePipe,
    EblankoCategoryTranslatePipe,
    EblankoVesselServiceTypePipe,
    EblankoCargoClassificationTranslatePipe,
    EblankoBerthingContributionDestinationTypePipe,
    EblankoBerthingSubCategoryTranslatePipe,
    DotNumberFormatPipe
  ],
  imports: [SharedModule, SharedLayananModule, EblankoRoutingModule],
  exports: [],
  providers: [],
})
export class EblankoModule { }
