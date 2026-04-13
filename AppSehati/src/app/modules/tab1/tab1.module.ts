import { NgModule } from '@angular/core';
import { Tab1Page } from './pages/tab1.page';
import { SharedModule } from '@app/shared/shared.module';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';
import { Tab1PageRoutingModule } from './tab1.routing';

@NgModule({
  imports: [
    SharedModule,
    ExploreContainerComponentModule,
    Tab1PageRoutingModule
  ],
  declarations: [Tab1Page]
})
export class Tab1PageModule {}
