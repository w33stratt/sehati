import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { TabsPageRoutingModule } from './tabs.routing';
import { TabsPage } from './tabs.page';

@NgModule({
  imports: [
    SharedModule,
    TabsPageRoutingModule
  ],
  declarations: [TabsPage]
})
export class TabsPageModule {}
