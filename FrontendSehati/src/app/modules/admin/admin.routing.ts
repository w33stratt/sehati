import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AutoLoginRoleGuard } from '@app/core/guards/auto-login-role.guard';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { FaqFormComponent } from "@app/modules/admin/components/faq/faq-form.component";
import { FaqListComponent } from "@app/modules/admin/components/faq/faq-list.component";
import {
  ServiceCategoryFormComponent
} from "@app/modules/admin/components/service-category/service-category-form.component";
import {
  ServiceCategoryListComponent
} from "@app/modules/admin/components/service-category/service-category-list.component";
import { ServiceDocumentFormComponent } from "@app/modules/admin/components/service-document/service-document-form.component";
import { ServiceDocumentListComponent } from "@app/modules/admin/components/service-document/service-document-list.component";
import { ServiceFormComponent } from "@app/modules/admin/components/service/service-form.component";
import { ServiceListComponent } from "@app/modules/admin/components/service/service-list.component";
import { TutorialFormComponent } from "@app/modules/admin/components/tutorial/tutorial-form.component";
import { TutorialListComponent } from "@app/modules/admin/components/tutorial/tutorial-list.component";
import { BasePageComponent } from '@app/shared/components/base-page/base-page.component';
import { AnnouncementFormComponent } from './components/announcement/announcement-form.component';
import { AnnouncementListComponent } from './components/announcement/announcement-list.component';
import { CarouselFormComponent } from './components/carousel/carousel-form.component';
import { CarouselListComponent } from './components/carousel/carousel-list.component';
import { CheckBillingComponent } from './components/check-billing/check-billing.component';
import { ChecklistFormComponent } from './components/checklist/checklist-form.component';
import { ChecklistListComponent } from './components/checklist/checklist-list.component';
import { CompanyFormComponent } from './components/company/company-form.component';
import { CompanyListComponent } from './components/company/company-list.component';
import { ExternalLinkFormComponent } from './components/external-link/external-link-form.component';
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
import { RoleGuard } from '@app/core/guards/role.guard';
import { SignerListComponent } from './components/signer/signer-list.component';
import { SignerFormComponent } from './components/signer/signer-form.component';
import { MonitoringComponent } from './components/monitoring/monitoring.component';
import { DataComponent } from './components/data/data.component';

export const routes: Routes = [
  {
    path: '', component: BasePageComponent, canActivate: [AutoLoginRoleGuard], data: { roles: ['all'] }, children: [
      { path: '', pathMatch: 'full', redirectTo: 'user' },
      {
        path: 'company', canActivate: [RoleGuard], data: { roles: [SehatiRole.Administrator] }, children: [
          { path: '', component: CompanyListComponent },
          { path: 'create', component: CompanyFormComponent },
          { path: ':companyId', component: CompanyFormComponent }
        ]
      },
      {
        path: 'user', canActivate: [RoleGuard], data: { roles: [SehatiRole.Administrator] }, children: [
          { path: '', component: UserListComponent },
          { path: 'create', component: UserFormComponent },
          { path: ':userId', component: UserFormComponent }
        ]
      },
      {
        path: 'checklist', canActivate: [RoleGuard], data: { roles: [SehatiRole.Administrator] }, children: [
          { path: '', component: ChecklistListComponent },
          { path: 'create', component: ChecklistFormComponent },
          { path: ':checklistId', component: ChecklistFormComponent }
        ]
      },
      {
        path: 'code', canActivate: [RoleGuard], data: { roles: [SehatiRole.Administrator] }, children: [
          { path: '', component: LayananCodeListComponent },
          { path: 'create', component: LayananCodeFormComponent },
          { path: ':layananCodeId', component: LayananCodeFormComponent }
        ]
      },
      {
        path: 'tariff', canActivate: [RoleGuard], data: { roles: [SehatiRole.Administrator] }, children: [
          { path: '', component: TariffListComponent },
          { path: 'create', component: TariffFormComponent },
          { path: ':tariffId', component: TariffFormComponent }
        ]
      },
      {
        path: 'layanan-tariff', canActivate: [RoleGuard], data: { roles: [SehatiRole.Administrator] }, children: [
          { path: '', component: LayananTariffListComponent },
          { path: 'create', component: LayananTariffFormComponent },
          { path: ':layananTariffId', component: LayananTariffFormComponent }
        ]
      },
      {
        path: 'unavailable-user', canActivate: [RoleGuard], data: { roles: [SehatiRole.Administrator] }, children: [
          { path: '', component: UnavailableUserListComponent },
          { path: 'create', component: UnavailableFormComponent },
          { path: ':unavailableUserId', component: UnavailableFormComponent }
        ]
      },
      {
        path: 'signer', canActivate: [RoleGuard], data: { roles: [SehatiRole.Administrator] }, children: [
          { path: '', component: SignerListComponent },
          { path: 'create', component: SignerFormComponent },
          { path: ':signerId', component: SignerFormComponent }
        ]
      },
      {
        path: 'billing/check', children: [
          { path: '', component: CheckBillingComponent },
        ]
      },
      {
        path: 'data', children: [
          { path: 'service', component: SupersetDashboardComponent, data: { dashboardId: '2455086b-adba-4ff5-8ad2-c65f14368afa' } },
          { path: 'vessel', component: SupersetDashboardComponent, data: { dashboardId: '4ce8e8dc-da5d-49c7-a6eb-48513fd280b5' } },
          { path: 'port', component: SupersetDashboardComponent, data: { dashboardId: '04a17857-30d2-4b90-9b3a-b471993f2c9d' } },
          { path: 'seafarer', component: SupersetDashboardComponent, data: { dashboardId: '8d602acb-4b68-4674-8913-f073e282c085' } },
          { path: 'employee', component: SupersetDashboardComponent, data: { dashboardId: '2a81debd-82ee-4ab2-bae6-2d2b5a5899dd' } },
        ]
      },
      {
        path: 'carousel', canActivate: [RoleGuard], data: { roles: [SehatiRole.AdministratorPortal] }, children: [
          { path: '', component: CarouselListComponent },
          { path: 'create', component: CarouselFormComponent },
          { path: ':carouselId', component: CarouselFormComponent }
        ]
      },
      {
        path: 'announcement', canActivate: [RoleGuard], data: { roles: [SehatiRole.AdministratorPortal] }, children: [
          { path: '', component: AnnouncementListComponent },
          { path: 'create', component: AnnouncementFormComponent },
          { path: ':announcementId', component: AnnouncementFormComponent }
        ]
      },
      {
        path: 'faq', canActivate: [RoleGuard], data: { roles: [SehatiRole.AdministratorPortal] }, children: [
          { path: '', component: FaqListComponent },
          { path: 'create', component: FaqFormComponent },
          { path: ':faqId', component: FaqFormComponent }
        ]
      },
      {
        path: 'video-tutorial', canActivate: [RoleGuard], data: { roles: [SehatiRole.AdministratorPortal] }, children: [
          { path: '', component: TutorialListComponent },
          { path: 'create', component: TutorialFormComponent },
          { path: ':tutorialId', component: TutorialFormComponent }
        ]
      },
      {
        path: 'external-link', canActivate: [RoleGuard], data: { roles: [SehatiRole.AdministratorPortal] }, children: [
          { path: '', component: ExternalLinkListComponent },
          { path: 'create', component: ExternalLinkFormComponent },
          { path: ':externalLinkId', component: ExternalLinkFormComponent }
        ]
      },
      {
        path: 'service-category', canActivate: [RoleGuard], data: { roles: [SehatiRole.AdministratorPortal] }, children: [
          { path: '', component: ServiceCategoryListComponent },
          { path: 'create', component: ServiceCategoryFormComponent },
          { path: ':serviceCategoryId', component: ServiceCategoryFormComponent }
        ]
      },
      {
        path: 'monitoring', canActivate: [RoleGuard], data: { roles: [SehatiRole.AdministratorPortal] }, children: [
          { path: '', component: MonitoringComponent },
        ]
      },
      {
        path: 'data-pelayanan', canActivate: [RoleGuard], data: { roles: [SehatiRole.AdministratorPortal] }, children: [
          { path: '', component: DataComponent },
        ]
      },
      {
        path: 'service', canActivate: [RoleGuard], data: { roles: [SehatiRole.AdministratorPortal] }, children: [
          { path: '', component: ServiceListComponent },
          { path: 'create', component: ServiceFormComponent },
          {
            path: ':serviceId', children:
              [
                { path: '', component: ServiceFormComponent },
                {
                  path: 'documents', children:
                    [
                      { path: '', component: ServiceDocumentListComponent },
                      { path: 'create', component: ServiceDocumentFormComponent },
                      { path: ':documentId', component: ServiceDocumentFormComponent }
                    ]
                }
              ]
          }
        ]
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule { }
