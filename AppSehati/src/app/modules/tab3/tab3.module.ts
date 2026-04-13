import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';
import { Tab3PageRoutingModule } from './tab3.routing';
import { Tab3Page } from './pages/tab3.page';

@NgModule({
  imports: [
    SharedModule,
    ExploreContainerComponentModule,
    Tab3PageRoutingModule
  ],
  declarations: [Tab3Page]
})
export class Tab3PageModule {}
