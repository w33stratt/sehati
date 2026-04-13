import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared';
import { ApproveTaskComponent } from './components/approve-task/approve-task.component';
import { AssignEvaluatorFormComponent } from './components/assign-evaluator/assign-evaluator-form.component';
import { AssignEvaluatorListComponent } from './components/assign-evaluator/assign-evaluator-list.component';
import { CheckBillingStatusComponent } from './components/check-billing-status/check-billing-status.component';
import { ChecklistFormComponent } from './components/checklist/checklist-form.component';
import { ChecklistViewComponent } from './components/checklist/checklist-view.component';
import { CompanyDescriptionComponent } from './components/company-description/company-description.component';
import { CoordinateFormComponent } from './components/coordinate/coordinate-form.component';
import { CoordinateListComponent } from './components/coordinate/coordinate-list.component';
import { DatePickerFormComponent } from './components/date-picker/date-picker-form.component';
import { DjplSeafarerFormComponent } from './components/djpl-seafarer/djpl-seafarer-form.component';
import { DjplSeafarerSearchByCertificateComponent } from './components/djpl-seafarer/djpl-seafarer-search-by-certificate.component';
import { DjplSeafarerSearchComponent } from './components/djpl-seafarer/djpl-seafarer-search.component';
import { ManageDjplSeafarerComponent } from './components/djpl-seafarer/manage-djpl-seafarer.component';
import { DockFormComponent } from './components/dock/dock-form.component';
import { DockInfoFormComponent } from './components/dock/dock-info-form.component';
import { DockInfoListComponent } from './components/dock/dock-info-list.component';
import { DockListComponent } from './components/dock/dock-list.component';
import { DocumentUploadComponent } from './components/document-upload/document-upload.component';
import { EmployeePickerFormComponent } from './components/employee-picker/employee-picker-form.component';
import { EmployeePickerListComponent } from './components/employee-picker/employee-picker-list.component';
import { KbliPickerFormComponent } from './components/kbli-picker/kbli-picker-form.component';
import { KbliPickerListComponent } from './components/kbli-picker/kbli-picker-list.component';
import { LocationFormCityDropdownComponent } from './components/location-form/city-dropdown.component';
import { LocationFormComponent } from './components/location-form/location-form.component';
import { LocationFormProvinceDropdownComponent } from './components/location-form/province-dropdown.component';
import { LocationFormRegionFormComponent } from './components/location-form/region-form.component';
import { LocationFormSubdistrictDropdownComponent } from './components/location-form/subdistrict-dropdown.component';
import { LocationFormWardDropdownComponent } from './components/location-form/ward-dropdown.component';
import { MultipleInputComponent } from './components/multiple-input/multiple-input.component';
import { NoteMessageComponent } from './components/note/note-message.component';
import { NoteViewComponent } from './components/note/note-view.component';
import { OssDescriptionComponent } from './components/oss/oss-description.component';
import { OssLegalDataComponent } from './components/oss/oss-legal-data.component';
import { OssPersonInChargeListComponent } from './components/oss/oss-person-in-charge-list.component';
import { OssShareholderListComponent } from './components/oss/oss-shareholder-list.component';
import { PermitAdditionalProvisionsFormComponent } from './components/permit-additional-provisions-form/permit-additional-provisions-form.component';
import { PermitExpiredDetailedFormComponent } from './components/permit-expired-detailed-form/permit-expired-detailed-form.component';
import { PermitExpiredMonthsFormComponent } from './components/permit-expired-months-form/permit-expired-months-form.component';
import { PermitNumberFormComponent } from './components/permit-number-form/permit-number-form.component';
import { PortDropdownComponent } from './components/port-dropdown/port-dropdown.component';
import { ProgressTrackerStatusComponent } from './components/progress-tracker-status/progress-tracker-status.component';
import { StringDataFormComponent } from './components/string-data/string-data-form.component';
import { StringDataListComponent } from './components/string-data/string-data-list.component';
import { SupervisorListComponent } from './components/supervisor-list/supervisor-list.component';
import { TransactionTimelineComponent } from './components/transaction/transaction-timeline.component';
import { GetDocumentTitlePipe } from './pipes/get-document-title.pipe';
import { HasDocumentTypesPipe } from './pipes/has-document-types.pipe';
import { GetBillingPipe } from './pipes/get-billing.pipe';

@NgModule({
  declarations: [
    ApproveTaskComponent,
    DatePickerFormComponent,
    ChecklistFormComponent,
    ChecklistViewComponent,    
    DocumentUploadComponent,
    StringDataListComponent,
    StringDataFormComponent,
    EmployeePickerListComponent,
    EmployeePickerFormComponent,
    NoteViewComponent,
    NoteMessageComponent,
    AssignEvaluatorListComponent,
    AssignEvaluatorFormComponent,
    KbliPickerListComponent,
    KbliPickerFormComponent,
    CheckBillingStatusComponent,
    ProgressTrackerStatusComponent,
    TransactionTimelineComponent,

    CompanyDescriptionComponent,
    OssDescriptionComponent,
    OssLegalDataComponent,
    OssPersonInChargeListComponent,
    OssShareholderListComponent,

    PermitNumberFormComponent,
    PermitExpiredMonthsFormComponent,
    PermitExpiredDetailedFormComponent,
    PermitAdditionalProvisionsFormComponent,

    CoordinateListComponent,
    CoordinateFormComponent,

    DockListComponent,
    DockFormComponent,
    DockInfoListComponent,
    DockInfoFormComponent,

    LocationFormComponent,
    LocationFormCityDropdownComponent,
    LocationFormProvinceDropdownComponent,
    LocationFormRegionFormComponent,
    LocationFormSubdistrictDropdownComponent,
    LocationFormWardDropdownComponent,

    PortDropdownComponent,
    MultipleInputComponent,
    SupervisorListComponent,

    // PIPES
    HasDocumentTypesPipe,
    GetDocumentTitlePipe,
    GetBillingPipe,

    // DJPL
    ManageDjplSeafarerComponent,
    DjplSeafarerFormComponent,
    DjplSeafarerSearchComponent,
    DjplSeafarerSearchByCertificateComponent,
  ],
  imports: [SharedModule],
  exports: [
    ApproveTaskComponent,
    DatePickerFormComponent,
    ChecklistFormComponent,    
    DocumentUploadComponent,
    StringDataListComponent,
    StringDataFormComponent,
    EmployeePickerListComponent,
    EmployeePickerFormComponent,
    NoteViewComponent,
    NoteMessageComponent,
    AssignEvaluatorListComponent,
    AssignEvaluatorFormComponent,
    KbliPickerListComponent,
    KbliPickerFormComponent,
    CheckBillingStatusComponent,
    ProgressTrackerStatusComponent,
    TransactionTimelineComponent,

    CompanyDescriptionComponent,
    OssDescriptionComponent,
    OssLegalDataComponent,
    OssPersonInChargeListComponent,
    OssShareholderListComponent,

    PermitNumberFormComponent,
    PermitExpiredMonthsFormComponent,
    PermitExpiredDetailedFormComponent,
    PermitAdditionalProvisionsFormComponent,

    CoordinateListComponent,
    CoordinateFormComponent,

    DockListComponent,
    DockFormComponent,
    DockInfoListComponent,
    DockInfoFormComponent,

    LocationFormComponent,
    LocationFormCityDropdownComponent,
    LocationFormProvinceDropdownComponent,
    LocationFormRegionFormComponent,
    LocationFormSubdistrictDropdownComponent,
    LocationFormWardDropdownComponent,

    PortDropdownComponent,
    MultipleInputComponent,
    SupervisorListComponent,

    // PIPES
    HasDocumentTypesPipe,
    GetDocumentTitlePipe,
    GetBillingPipe,

    // DJPL
    ManageDjplSeafarerComponent,
    DjplSeafarerFormComponent,
    DjplSeafarerSearchComponent,
    DjplSeafarerSearchByCertificateComponent,
  ],
  providers: [],
})
export class SharedLayananModule {}
