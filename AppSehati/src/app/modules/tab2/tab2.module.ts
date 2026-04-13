import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';
import { Tab2PageRoutingModule } from './tab2.routing';
import { Tab2Page } from './pages/tab2.page';

@NgModule({
  imports: [
    SharedModule,
    ExploreContainerComponentModule,
    Tab2PageRoutingModule
  ],
  declarations: [Tab2Page]
})
export class Tab2PageModule {}
