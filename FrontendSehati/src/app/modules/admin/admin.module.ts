import { NgModule } from '@angular/core';
import { CompanyListFilterComponent } from "@app/modules/admin/components/company/company-list-filter.component";
import { FaqFormComponent } from "@app/modules/admin/components/faq/faq-form.component";
import { FaqListFilterComponent } from "@app/modules/admin/components/faq/faq-list-filter.component";
import { FaqListComponent } from "@app/modules/admin/components/faq/faq-list.component";
import { LayananCodeListFilterComponent } from "@app/modules/admin/components/layanan-code/layanan-code-list-filter.component";
import { ServiceCategoryFormComponent } from "@app/modules/admin/components/service-category/service-category-form.component";
import { ServiceCategoryListFilterComponent } from "@app/modules/admin/components/service-category/service-category-list-filter.component";
import { ServiceCategoryListComponent } from "@app/modules/admin/components/service-category/service-category-list.component";
import { ServiceDocumentFormComponent } from '@app/modules/admin/components/service-document/service-document-form.component';
import { ServiceDocumentListFilterComponent } from '@app/modules/admin/components/service-document/service-document-list-filter.component';
import { ServiceDocumentListComponent } from '@app/modules/admin/components/service-document/service-document-list.component';
import { ServiceFormComponent } from '@app/modules/admin/components/service/service-form.component';
import { ServiceListFilterComponent } from '@app/modules/admin/components/service/service-list-filter.component';
import { ServiceListComponent } from '@app/modules/admin/components/service/service-list.component';
import { TariffListFilterComponent } from "@app/modules/admin/components/tariff/tariff-list-filter.component";
import { TutorialFormComponent } from "@app/modules/admin/components/tutorial/tutorial-form.component";
import { TutorialListFilterComponent } from "@app/modules/admin/components/tutorial/tutorial-list-filter.component";
import { TutorialListComponent } from "@app/modules/admin/components/tutorial/tutorial-list.component";
import { UserListFilterComponent } from "@app/modules/admin/components/user/user-list-filter.component";
import { SharedModule } from '@app/shared';
import { EditorModule } from "@tinymce/tinymce-angular";
import { AdminRoutingModule } from './admin.routing';
import { AnnouncementFormComponent } from './components/announcement/announcement-form.component';
import { AnnouncementListFilterComponent } from './components/announcement/announcement-list-filter.component';
import { AnnouncementListComponent } from './components/announcement/announcement-list.component';
import { CarouselFormComponent } from './components/carousel/carousel-form.component';
import { CarouselListFilterComponent } from './components/carousel/carousel-list-filter.component';
import { CarouselListComponent } from './components/carousel/carousel-list.component';
import { CheckBillingComponent } from './components/check-billing/check-billing.component';
import { ChecklistFormComponent } from './components/checklist/checklist-form.component';
import { ChecklistListFilterComponent } from './components/checklist/checklist-list-filter.component';
import { ChecklistListComponent } from './components/checklist/checklist-list.component';
import { CompanyFormComponent } from './components/company/company-form.component';
import { CompanyListComponent } from './components/company/company-list.component';
import { ExternalLinkFormComponent } from './components/external-link/external-link-form.component';
import { ExternalLinkListFilterComponent } from './components/external-link/external-link-list-filter.component';
import { ExternalLinkListComponent } from './components/external-link/external-link-list.component';
import { LayananCodeFormComponent } from './components/layanan-code/layanan-code-form.component';
import { LayananCodeListComponent } from './components/layanan-code/layanan-code-list.component';
import { LayananTariffFormComponent } from './components/layanan-tariff/layanan-tariff-form.component';
import { LayananTariffListComponent } from './components/layanan-tariff/layanan-tariff-list.component';
import { SupersetDashboardComponent } from './components/superset-dashboard/superset-dashboard.component';
import { TariffFormComponent } from './components/tariff/tariff-form.component';
import { TariffListComponent } from './components/tariff/tariff-list.component';
import { UnavailableFormComponent } from './components/unavailable-user/unavailable-user-form.component';
import { UnavailableUserListComponent } from './components/unavailable-user/unavailable-user-list.component';
import { UserFormComponent } from './components/user/user-form.component';
import { UserListComponent } from './components/user/user-list.component';
import { TINYMCE_SCRIPT_SRC } from '@tinymce/tinymce-angular';
import { SignerListComponent } from './components/signer/signer-list.component';
import { SignerFormComponent } from './components/signer/signer-form.component';
import { SignerListFilterComponent } from './components/signer/signer-list-filter.component';
import { MonitoringComponent } from './components/monitoring/monitoring.component';
import { DataComponent } from './components/data/data.component';

@NgModule({
  declarations: [
    CompanyListComponent,
    CompanyListFilterComponent,
    CompanyFormComponent,

    ChecklistListComponent,
    ChecklistListFilterComponent,
    ChecklistFormComponent,

    LayananCodeListComponent,
    LayananCodeListFilterComponent,
    LayananCodeFormComponent,

    UnavailableUserListComponent,
    UnavailableFormComponent,

    LayananTariffListComponent,
    LayananTariffFormComponent,

    TariffListComponent,
    TariffListFilterComponent,
    TariffFormComponent,

    SignerListComponent,
    SignerListFilterComponent,
    SignerFormComponent,    

    CheckBillingComponent,
    
    // PORTAL COMPONENTS
    UserListComponent,
    UserListFilterComponent,
    UserFormComponent,
    CarouselListComponent,
    CarouselFormComponent,
    CarouselListFilterComponent,
    FaqListComponent,
    FaqListFilterComponent,
    FaqFormComponent,
    AnnouncementListComponent,
    AnnouncementFormComponent,
    AnnouncementListFilterComponent,
    TutorialListComponent,
    TutorialListFilterComponent,
    TutorialFormComponent,
    ExternalLinkListComponent,
    ExternalLinkFormComponent,
    ExternalLinkListFilterComponent,
    ServiceListComponent,
    ServiceDocumentListComponent,
    ServiceListFilterComponent,
    ServiceFormComponent,
    ServiceDocumentListFilterComponent,
    ServiceDocumentFormComponent,
    SupersetDashboardComponent,
    ServiceCategoryListComponent,
    ServiceCategoryFormComponent,
    ServiceCategoryListFilterComponent,
    MonitoringComponent,
    DataComponent,
  ],
  imports: [
    SharedModule,
    AdminRoutingModule,
    EditorModule,
  ],
  exports: [
    SupersetDashboardComponent
  ],
  providers: [
    { provide: TINYMCE_SCRIPT_SRC, useValue: 'tinymce/tinymce.min.js' }
  ],
})
export class AdminModule { }
