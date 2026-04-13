import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { SharedModule } from '@app/shared';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { CallToActionComponent } from './components/call-to-action/call-to-action.component';
import { CardComponent } from './components/card/card.component';
import { ContactUsComponent } from './components/contact-us/contact-us.component';
import { FaqFilterComponent } from './components/faq/faq-filter.component';
import { FaqComponent } from './components/faq/faq.component';
import { FooterComponent } from './components/footer/footer.component';
import { GuidesComponent } from './components/guides/guides.component';
import { HomeComponent } from './components/home/home.component';
import { NavComponent } from './components/nav/nav.component';
import { ServicesDetailComponent } from './components/services/services-detail.component';
import { ServicesComponent } from './components/services/services.component';
import { OtherServiceListComponent } from './components/other-service/other-service-list.component';
import { OtherServiceSwiperComponent } from './components/other-service/other-service-swiper.component';
import { SwiperComponent } from './components/swiper/swiper.component';
import { VerifyDocumentDetailComponent } from './components/verify-document/verify-document-detail.component';
import { VerifyDocumentComponent } from './components/verify-document/verify-document.component';
import { VideoComponent } from './components/video/video.component';
import { WebRoutingModule } from './web.routing';
import { VerifyDocumentService } from './services/verify-document.service';
import { ServicesFilterComponent } from './components/services/services-filter.component';
import { HeaderComponent } from './components/header/header.component';
import { ApiDocComponent } from './components/api/api-doc.component';
import { VesselScheduleComponent } from './components/vessel-schedule/vessel-schedule.component';
import { VesselScheduleCardComponent } from './components/vessel-schedule/vessel-schedule-card.component';
import { AnnouncementCardComponent } from './components/home/announcement-card.component';

@NgModule({
  declarations: [
    HomeComponent,
    AboutUsComponent,
    ContactUsComponent,
    NavComponent,
    FooterComponent,
    SwiperComponent,
    VerifyDocumentComponent,
    VerifyDocumentDetailComponent,    
    CallToActionComponent,
    GuidesComponent,
    FaqComponent,
    VesselScheduleComponent,
    FaqFilterComponent,
    CardComponent,
    VideoComponent,
    ServicesComponent,
    ServicesDetailComponent,
    ServicesFilterComponent,
    OtherServiceListComponent,
    OtherServiceSwiperComponent,
    HeaderComponent,
    ApiDocComponent,
    VesselScheduleCardComponent,
    AnnouncementCardComponent
  ],
  imports: [
    SharedModule,
    WebRoutingModule,
  ],
  exports: [
  ],
  providers: [
    VerifyDocumentService
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class WebModule { }
