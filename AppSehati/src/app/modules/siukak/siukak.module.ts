import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';

import { ComponentsModule } from '@app/components/components.module';
import { CommonModule } from '@angular/common';
import { SiukakRoutingModule } from './siukak.routing';
import { SiukakListPage } from './permit/siukak-list.page';
import { SiukakViewPage } from './permit/siukak-view.page';


@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    ComponentsModule,
    SiukakRoutingModule,
    // ComponentsModule,
  ],
  declarations: [
    SiukakListPage,
    SiukakViewPage,
  ],
  exports: [
    SiukakListPage,
    SiukakViewPage,
  ]
})
export class SiukakModule {}
