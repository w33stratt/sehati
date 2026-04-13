import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TasksPageRoutingModule } from './tasks-routing.module';

import { TasksPage } from './tasks.page';
import { TersusModule } from '../tersus/tersus.module';
import { TuksModule } from '../tuks/tuks.module';
import { SiukakModule } from '../siukak/siukak.module';
import { RsoModule } from '../rso/rso.module';
import { GarisPantaiModule } from '../garis-pantai/garis-pantai.module';
import { KerukModule } from '../keruk/keruk.module';
import { PBAModule } from '../pba/pba.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TasksPageRoutingModule,
    TersusModule,
    TuksModule,
    SiukakModule,
    RsoModule,
    GarisPantaiModule,
    KerukModule,
    PBAModule,
  ],
  declarations: [TasksPage]
})
export class TasksPageModule {}
