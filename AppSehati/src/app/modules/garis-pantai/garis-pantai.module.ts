import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';

import { ComponentsModule } from '@app/components/components.module';
import { CommonModule } from '@angular/common';
import { GarisPantaiRoutingModule } from './garis-pantai.routing';
import { PemanfaatanGarisPantaiListPage } from './pemanfaatan/pemanfaatan-garis-pantai-list.page';
import { PemanfaatanGarisPantaiViewPage } from './pemanfaatan/pemanfaatan-garis-pantai-view.page';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    ComponentsModule,
    GarisPantaiRoutingModule,
    // ComponentsModule,
  ],
  declarations: [
    PemanfaatanGarisPantaiListPage,
    PemanfaatanGarisPantaiViewPage
  ],
  exports: [
    PemanfaatanGarisPantaiListPage,
    PemanfaatanGarisPantaiViewPage
  ]
})
export class GarisPantaiModule {}
