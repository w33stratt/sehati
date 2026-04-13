import { NgModule } from '@angular/core';
import { DetailLayananPage } from './pages/detail-layanan.page';
import { SharedModule } from '@app/shared/shared.module';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';
import { LayananPageRoutingModule } from './layanan.routing';
import {ComponentsModule} from '@app/components/components.module'

@NgModule({
  imports: [
    SharedModule,
    ExploreContainerComponentModule,
    LayananPageRoutingModule,
    ComponentsModule
  ],
  declarations: [DetailLayananPage],
  exports:
  [
    DetailLayananPage
  ]
})
export class LayananPageModule {}
