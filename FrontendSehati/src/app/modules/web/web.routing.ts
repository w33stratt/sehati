import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VideoComponent } from "@app/modules/web/components/video/video.component";
import { AboutUsComponent } from './components/about-us/about-us.component';
import { ContactUsComponent } from './components/contact-us/contact-us.component';
import { FaqComponent } from './components/faq/faq.component';
import { GuidesComponent } from './components/guides/guides.component';
import { HomeComponent } from './components/home/home.component';
import { NavComponent } from './components/nav/nav.component';
import { ServicesDetailComponent } from './components/services/services-detail.component';
import { ServicesComponent } from './components/services/services.component';
import { OtherServiceListComponent } from './components/other-service/other-service-list.component';
import { VerifyDocumentDetailComponent } from './components/verify-document/verify-document-detail.component';
import { VerifyDocumentComponent } from './components/verify-document/verify-document.component';
import { ApiDocComponent } from './components/api/api-doc.component';
import { VesselScheduleComponent } from './components/vessel-schedule/vessel-schedule.component';

export const routes: Routes = [
  {
    path: '', canActivate: [], component: NavComponent, children: [
      { path: '', component: HomeComponent },
      { path: 'about-us', component: AboutUsComponent },
      { path: 'contact-us', component: ContactUsComponent },
      { path: 'index.jsp', component: VerifyDocumentComponent },
      { path: 'verify-document', component: VerifyDocumentComponent },
      { path: 'verify-document-detail', component: VerifyDocumentDetailComponent },
      { path: 'guides', component: GuidesComponent },
      { path: 'faq', component: FaqComponent },
      { path: 'vessel-schedule', component: VesselScheduleComponent},
      { path: 'video', component: VideoComponent },
      {
        path: 'services', children: [
          { path: '', component: ServicesComponent },
          { path: ':serviceId', component: ServicesDetailComponent },
        ]
      },
      { path: 'other-service', component: OtherServiceListComponent },
      {
        path: 'api-doc', component: ApiDocComponent, children: [
          { path: '**', component: ApiDocComponent }
        ]
      }
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WebRoutingModule { }
