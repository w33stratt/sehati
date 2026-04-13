import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';

import { ComponentsModule } from '@app/components/components.module';
import { CommonModule } from '@angular/common';
import { PBARoutingModule } from './pba.routing';
import { SalvagePbaListPage } from './salvage/salvage-pba-list.page';
import { SalvagePbaViewPage } from './salvage/salvage-pba-view.page';
import { PembangunanPerairanPbaListPage } from './membangun-bangunan-instalasi-perairan/pembangunan-perairan-pba-list.page';
import { PembangunanPerairanPbaViewPage } from './membangun-bangunan-instalasi-perairan/pembangunan-perairan-pba-view.page';

import { SuttListPage } from './sutt/sutt-list.page';
import { SuttViewPage } from './sutt/sutt-view.page';
import { PemanfaatanInstalasiPerairanListPage } from './pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-list.page';
import { PemanfaatanInstalasiPerairanViewPage } from './pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan-view.page';
import { PembongkaranInstalasiPerairanListPage } from './membongkar-bangunan/pembongkaran-instalasi-perairan-list.page';
import { PembongkaranInstalasiPerairanViewPage } from './membongkar-bangunan/pembongkaran-instalasi-perairan-view.page';



@NgModule({
    declarations: [
        SuttListPage,
        SuttViewPage,
        PemanfaatanInstalasiPerairanListPage,
        PemanfaatanInstalasiPerairanViewPage,
        PembongkaranInstalasiPerairanListPage,
        PembongkaranInstalasiPerairanViewPage,
        SalvagePbaViewPage,
        SalvagePbaListPage,
        PembangunanPerairanPbaViewPage,
        PembangunanPerairanPbaListPage
    ],
    imports: [
        CommonModule,
        SharedModule,
        ComponentsModule,
        PBARoutingModule,
    ],
    exports: [
        SuttListPage,
        SuttViewPage,
        PemanfaatanInstalasiPerairanListPage,
        PemanfaatanInstalasiPerairanViewPage,
        PembongkaranInstalasiPerairanListPage,
        PembongkaranInstalasiPerairanViewPage,
        SalvagePbaViewPage,
        SalvagePbaListPage,
        PembangunanPerairanPbaViewPage,
        PembangunanPerairanPbaListPage
    ],
    providers: [],
})
export class PBAModule { }
