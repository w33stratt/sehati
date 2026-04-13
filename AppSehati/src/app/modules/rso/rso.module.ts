import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';

import { ComponentsModule } from '@app/components/components.module';
import { CommonModule } from '@angular/common';
import { RsoRoutingModule } from './rso.routing';
import { RsoListPage } from './rso-list.page';
import { RsoViewPage } from './rso-view.page';


@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    ComponentsModule,
    RsoRoutingModule,
    // ComponentsModule,
  ],
  declarations: [
    RsoListPage,
    RsoViewPage,
  ],
  exports: [
    RsoListPage,
    RsoViewPage,
  ]
})
export class RsoModule {}
